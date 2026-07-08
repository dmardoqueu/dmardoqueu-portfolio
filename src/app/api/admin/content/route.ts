import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import matter from "gray-matter";
import { isAdmin } from "@/lib/admin-auth";

const CONTENT_DIR = path.join(process.cwd(), "src/content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");

/** Resolve o arquivo alvo garantindo que fique dentro de src/content. */
function resolveTarget(file: string): string | null {
  if (file === "profile") return path.join(CONTENT_DIR, "profile.json");
  if (file === "projects") return path.join(CONTENT_DIR, "projects.json");
  if (file.startsWith("post:")) {
    const slug = file.slice(5);
    if (!/^[a-z0-9-]+$/.test(slug)) return null;
    return path.join(POSTS_DIR, `${slug}.mdx`);
  }
  return null;
}

export async function GET(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  const file = new URL(request.url).searchParams.get("file");
  if (file === "posts-list") {
    const posts = fs.existsSync(POSTS_DIR)
      ? fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, ""))
      : [];
    return NextResponse.json({ posts });
  }

  const target = file && resolveTarget(file);
  if (!target || !fs.existsSync(target)) {
    return NextResponse.json({ error: "Arquivo não encontrado" }, { status: 404 });
  }
  return NextResponse.json({ content: fs.readFileSync(target, "utf-8") });
}

export async function PUT(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });

  // Na Vercel o filesystem é somente leitura: o admin funciona localmente
  // (npm run dev) e o deploy leva o conteúdo novo via git push.
  if (process.env.VERCEL) {
    return NextResponse.json(
      { error: "Filesystem somente leitura em produção. Edite localmente e faça git push — ou use o botão Exportar." },
      { status: 501 },
    );
  }

  const body = await request.json().catch(() => null);
  if (!body?.file || typeof body.content !== "string") {
    return NextResponse.json({ error: "Requisição inválida" }, { status: 400 });
  }

  const target = resolveTarget(body.file);
  if (!target) return NextResponse.json({ error: "Arquivo inválido" }, { status: 400 });

  // valida antes de gravar
  try {
    if (target.endsWith(".json")) JSON.parse(body.content);
    else matter(body.content);
  } catch (e) {
    return NextResponse.json(
      { error: `Conteúdo inválido: ${e instanceof Error ? e.message : "erro de sintaxe"}` },
      { status: 422 },
    );
  }

  fs.writeFileSync(target, body.content, "utf-8");
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
  if (process.env.VERCEL) {
    return NextResponse.json({ error: "Filesystem somente leitura em produção" }, { status: 501 });
  }

  const file = new URL(request.url).searchParams.get("file");
  if (!file?.startsWith("post:")) {
    return NextResponse.json({ error: "Apenas artigos podem ser excluídos" }, { status: 400 });
  }
  const target = resolveTarget(file);
  if (!target || !fs.existsSync(target)) {
    return NextResponse.json({ error: "Arquivo não encontrado" }, { status: 404 });
  }
  fs.unlinkSync(target);
  return NextResponse.json({ ok: true });
}
