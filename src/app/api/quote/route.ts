import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/config/site";

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/zip",
  "application/x-zip-compressed",
];

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().max(40).optional().or(z.literal("")),
  projectType: z.string().min(1).max(80),
  message: z.string().min(20).max(8000),
  company: z.string().max(0).optional().or(z.literal("")),
});

/**
 * Recebe a solicitação de orçamento (multipart, com anexos).
 * Com RESEND_API_KEY definida, envia por e-mail via Resend com os
 * anexos em base64; sem ela, registra no log do servidor (dev).
 */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Requisição inválida" }, { status: 400 });
  }

  const parsed = schema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone") ?? "",
    projectType: form.get("projectType"),
    message: form.get("message"),
    company: form.get("company") ?? "",
  });
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }
  const data = parsed.data;

  // honeypot preenchido = bot; responde ok sem fazer nada
  if (data.company) return NextResponse.json({ ok: true });

  const files = form
    .getAll("attachments")
    .filter((f): f is File => f instanceof File && f.size > 0)
    .slice(0, MAX_FILES);

  const totalBytes = files.reduce((s, f) => s + f.size, 0);
  if (totalBytes > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: "Anexos excedem 4 MB" }, { status: 413 });
  }
  if (files.some((f) => f.type && !ALLOWED_TYPES.includes(f.type))) {
    return NextResponse.json({ error: "Tipo de anexo não permitido" }, { status: 415 });
  }

  const text = [
    `Nome: ${data.name}`,
    `E-mail: ${data.email}`,
    data.phone ? `Telefone: ${data.phone}` : null,
    `Tipo de projeto: ${data.projectType}`,
    "",
    data.message,
  ]
    .filter((l) => l !== null)
    .join("\n");

  if (process.env.RESEND_API_KEY) {
    const attachments = await Promise.all(
      files.map(async (file) => ({
        filename: file.name,
        content: Buffer.from(await file.arrayBuffer()).toString("base64"),
      })),
    );

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfólio <onboarding@resend.dev>",
        to: [site.email],
        reply_to: data.email,
        subject: `[Orçamento] ${data.projectType} — ${data.name}`,
        text,
        attachments,
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Falha no envio" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  console.log("[orçamento] RESEND_API_KEY ausente — solicitação recebida:", {
    ...data,
    attachments: files.map((f) => `${f.name} (${f.size}b)`),
  });
  return NextResponse.json({ ok: true });
}
