import { getPosts, getProjects } from "@/lib/content";
import { PaletteClient } from "./palette-client";
import { Terminal } from "@/features/terminal/terminal";

/** Server wrapper: monta o índice de busca global e injeta no cliente. */
export function CommandPalette() {
  const projects = getProjects().map((p) => ({
    title: p.title,
    subtitle: p.tagline,
    href: `/projects/${p.slug}`,
    group: "Projetos",
    keywords: [p.title, p.tagline, ...p.stack, p.category].join(" ").toLowerCase(),
  }));

  const posts = getPosts().map((p) => ({
    title: p.title,
    subtitle: p.description,
    href: `/blog/${p.slug}`,
    group: "Artigos",
    keywords: [p.title, p.description, ...p.tags].join(" ").toLowerCase(),
  }));

  const pages = [
    { title: "Início", subtitle: "Página inicial", href: "/", group: "Páginas", keywords: "home inicio hero" },
    { title: "Projetos", subtitle: "Todos os projetos com filtros e busca", href: "/projects", group: "Páginas", keywords: "projetos trabalhos portfolio work" },
    { title: "Blog", subtitle: "Artigos técnicos", href: "/blog", group: "Páginas", keywords: "blog artigos posts" },
    { title: "Sobre", subtitle: "Minha história", href: "/#sobre", group: "Páginas", keywords: "sobre about historia experiencia" },
    { title: "Contato", subtitle: "Vamos conversar", href: "/#contato", group: "Páginas", keywords: "contato email formulario contact" },
  ];

  return (
    <>
      <PaletteClient items={[...pages, ...projects, ...posts]} />
      <Terminal />
    </>
  );
}
