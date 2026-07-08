"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Command, FileDown } from "lucide-react";
import { site } from "@/config/site";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { href: "/servicos", label: "Serviços" },
  { href: "/projects", label: "Projetos" },
  { href: "/blog", label: "Blog" },
  { href: "/#sobre", label: "Sobre" },
  { href: "/#contato", label: "Contato" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openPalette = () => {
    window.dispatchEvent(new CustomEvent("palette:open"));
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent",
      )}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 lg:px-12"
      >
        <Link href="/" className="group flex items-baseline gap-1.5" aria-label="Início">
          <span className="display text-xl">dm</span>
          <span className="size-1.5 translate-y-[-1px] rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "link-underline text-sm transition-colors",
                pathname === l.href ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={site.links.resume}
            download
            className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-2 font-mono text-[0.7rem] tracking-wider text-muted transition-colors hover:border-accent hover:text-accent sm:flex"
          >
            <FileDown size={13} aria-hidden />
            CV
          </a>
          <button
            onClick={openPalette}
            aria-label="Abrir busca e comandos (Ctrl+K)"
            className="flex h-9 items-center gap-2 rounded-full border border-line px-3.5 font-mono text-[0.7rem] tracking-wider text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <Command size={13} aria-hidden />
            <span className="hidden sm:inline">K</span>
          </button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
