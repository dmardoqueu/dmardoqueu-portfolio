import Link from "next/link";
import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-6 py-12 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <p className="display text-2xl">
            Diôgo <em className="italic text-accent">Mardoqueu</em>
          </p>
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-muted hover:text-fg"
            >
              GitHub
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-sm text-muted hover:text-fg"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${site.email}`}
              className="link-underline text-sm text-muted hover:text-fg"
            >
              {site.email}
            </a>
            <Link href="/blog" className="link-underline text-sm text-muted hover:text-fg">
              Blog
            </Link>
            <Link href="/servicos" className="link-underline text-sm text-muted hover:text-fg">
              Serviços
            </Link>
          </nav>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-line pt-6 sm:flex-row">
          <p className="font-mono text-[0.7rem] tracking-wider text-subtle">
            © {new Date().getFullYear()} — {site.fullName.toUpperCase()}
          </p>
          <p className="font-mono text-[0.7rem] tracking-wider text-subtle">
            DESIGN & CÓDIGO POR MIM · NEXT.JS · TAILWIND · MOTION
          </p>
        </div>
      </div>
    </footer>
  );
}
