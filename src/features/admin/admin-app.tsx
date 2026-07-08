"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Download, FilePlus2, Loader2, LogOut, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Tab = "profile" | "projects" | "posts";

const NEW_POST_TEMPLATE = `---
title: "Título do artigo"
description: "Resumo de uma linha que aparece na listagem e no SEO."
date: "${new Date().toISOString().slice(0, 10)}"
tags: ["tag1", "tag2"]
draft: true
---

Escreva aqui em Markdown/MDX. Remova \`draft: true\` para publicar.
`;

/**
 * CMS local: edita os arquivos de conteúdo (perfil, projetos, artigos)
 * sem tocar em código. Em produção (Vercel) o filesystem é somente
 * leitura — edite rodando \`npm run dev\` e publique com git push.
 */
export function AdminApp() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [tab, setTab] = useState<Tab>("projects");
  const [posts, setPosts] = useState<string[]>([]);
  const [activePost, setActivePost] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "saving" | "saved" | "error">("idle");
  const [message, setMessage] = useState("");

  const fileKey = tab === "posts" ? (activePost ? `post:${activePost}` : null) : tab;

  const load = useCallback(async (key: string) => {
    const res = await fetch(`/api/admin/content?file=${encodeURIComponent(key)}`);
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    const json = await res.json();
    setContent(json.content ?? "");
    setStatus("idle");
  }, []);

  const loadPosts = useCallback(async () => {
    const res = await fetch("/api/admin/content?file=posts-list");
    if (res.status === 401) {
      setAuthed(false);
      return;
    }
    const json = await res.json();
    setPosts(json.posts ?? []);
    setAuthed(true);
  }, []);

  // fetch-on-mount/on-change: o estado só muda após a resposta da rede
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPosts();
  }, [loadPosts]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (authed && fileKey) load(fileKey);
  }, [authed, fileKey, load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      setAuthed(true);
      loadPosts();
    } else {
      const json = await res.json().catch(() => ({}));
      setAuthError(json.error ?? "Falha na autenticação");
    }
  };

  const save = async () => {
    if (!fileKey) return;
    setStatus("saving");
    setMessage("");
    const res = await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ file: fileKey, content }),
    });
    if (res.ok) {
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    } else {
      const json = await res.json().catch(() => ({}));
      setStatus("error");
      setMessage(json.error ?? "Erro ao salvar");
    }
  };

  const createPost = () => {
    const slug = prompt("Slug do novo artigo (ex.: meu-artigo-novo):");
    if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
      if (slug) alert("Use apenas letras minúsculas, números e hífens.");
      return;
    }
    setPosts((p) => [...p, slug]);
    setActivePost(slug);
    setContent(NEW_POST_TEMPLATE);
  };

  const deletePost = async () => {
    if (!activePost || !confirm(`Excluir o artigo "${activePost}"?`)) return;
    await fetch(`/api/admin/content?file=post:${activePost}`, { method: "DELETE" });
    setActivePost(null);
    loadPosts();
  };

  const exportFile = () => {
    const name = tab === "posts" ? `${activePost}.mdx` : `${tab}.json`;
    const blob = new Blob([content], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const logout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthed(false);
  };

  if (authed === null) {
    return (
      <div className="flex min-h-svh items-center justify-center">
        <Loader2 className="animate-spin text-subtle" aria-label="Carregando" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="flex min-h-svh items-center justify-center px-6">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl border border-line bg-raised p-8">
          <p className="mono-label text-accent">Área administrativa</p>
          <h1 className="display mt-3 text-3xl">Entrar</h1>
          <label htmlFor="admin-password" className="mono-label mb-2 mt-8 block">
            Senha
          </label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm focus:border-accent focus:outline-none"
          />
          {authError && <p role="alert" className="mt-3 text-sm text-accent">{authError}</p>}
          <Button type="submit" className="mt-6 w-full">
            Acessar
          </Button>
          <p className="mt-5 text-xs leading-relaxed text-subtle">
            Defina <code className="font-mono">ADMIN_PASSWORD</code> no <code className="font-mono">.env.local</code> para habilitar.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-24 pt-28 lg:px-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mono-label text-accent">CMS</p>
          <h1 className="display mt-2 text-4xl">Conteúdo</h1>
        </div>
        <button onClick={logout} className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
          <LogOut size={14} aria-hidden /> Sair
        </button>
      </div>

      <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Tipo de conteúdo">
        {(
          [
            { value: "profile", label: "Perfil" },
            { value: "projects", label: "Projetos" },
            { value: "posts", label: "Artigos" },
          ] as { value: Tab; label: string }[]
        ).map((t) => (
          <button
            key={t.value}
            role="tab"
            aria-selected={tab === t.value}
            onClick={() => {
              setTab(t.value);
              setActivePost(null);
              setContent("");
            }}
            className={`rounded-full border px-5 py-2 text-sm transition-colors ${
              tab === t.value
                ? "border-accent bg-accent-dim text-accent"
                : "border-line text-muted hover:text-fg"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "posts" && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {posts.map((slug) => (
            <button
              key={slug}
              onClick={() => setActivePost(slug)}
              className={`rounded-lg border px-3.5 py-1.5 font-mono text-[0.72rem] transition-colors ${
                activePost === slug ? "border-accent text-accent" : "border-line text-muted hover:text-fg"
              }`}
            >
              {slug}.mdx
            </button>
          ))}
          <button
            onClick={createPost}
            className="flex items-center gap-1.5 rounded-lg border border-dashed border-line-strong px-3.5 py-1.5 font-mono text-[0.72rem] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <FilePlus2 size={12} aria-hidden /> novo artigo
          </button>
        </div>
      )}

      {fileKey ? (
        <>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            spellCheck={false}
            aria-label="Editor de conteúdo"
            className="mt-6 h-[52vh] w-full resize-y rounded-2xl border border-line bg-raised p-6 font-mono text-[0.82rem] leading-relaxed focus:border-accent focus:outline-none"
          />
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button onClick={save} disabled={status === "saving" || status === "loading"}>
              {status === "saving" ? (
                <>
                  <Loader2 size={15} className="animate-spin" aria-hidden /> Salvando…
                </>
              ) : status === "saved" ? (
                <>
                  <Check size={15} aria-hidden /> Salvo
                </>
              ) : (
                "Salvar alterações"
              )}
            </Button>
            <Button variant="ghost" onClick={exportFile}>
              <Download size={15} aria-hidden /> Exportar
            </Button>
            {tab === "posts" && activePost && (
              <Button variant="subtle" onClick={deletePost}>
                <Trash2 size={15} aria-hidden /> Excluir artigo
              </Button>
            )}
            {status === "error" && <p role="alert" className="text-sm text-accent">{message}</p>}
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-subtle">
            As alterações são gravadas em <code className="font-mono">src/content/</code>. Na Vercel o
            filesystem é somente leitura: edite localmente com <code className="font-mono">npm run dev</code> e
            publique com <code className="font-mono">git push</code> — o deploy atualiza o site.
          </p>
        </>
      ) : (
        <p className="mt-10 rounded-xl border border-line bg-raised p-8 text-sm text-muted">
          Selecione um artigo acima ou crie um novo.
        </p>
      )}
    </div>
  );
}
