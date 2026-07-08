"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileDown, Moon, Search, SquareTerminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { site } from "@/config/site";

export interface PaletteItem {
  title: string;
  subtitle: string;
  href: string;
  group: string;
  keywords: string;
}

interface Action {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  run: () => void;
  keywords: string;
}

export function PaletteClient({ items }: { items: PaletteItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const actions: Action[] = useMemo(
    () => [
      {
        title: "Abrir terminal",
        subtitle: "Modo interativo — Ctrl+`",
        icon: <SquareTerminal size={15} aria-hidden />,
        run: () => window.dispatchEvent(new CustomEvent("terminal:open")),
        keywords: "terminal console shell cli",
      },
      {
        title: "Alternar tema",
        subtitle: "Claro / escuro",
        icon: <Moon size={15} aria-hidden />,
        run: () => {
          const light = document.documentElement.getAttribute("data-theme") === "light";
          if (light) document.documentElement.removeAttribute("data-theme");
          else document.documentElement.setAttribute("data-theme", "light");
          try { localStorage.setItem("theme", light ? "dark" : "light"); } catch {}
        },
        keywords: "tema theme claro escuro dark light",
      },
      {
        title: "Baixar currículo",
        subtitle: "PDF",
        icon: <FileDown size={15} aria-hidden />,
        run: () => window.open(site.links.resume, "_blank"),
        keywords: "cv curriculo resume pdf baixar download",
      },
      {
        title: "GitHub",
        subtitle: "@" + site.githubUsername,
        icon: <GithubIcon size={15} />,
        run: () => window.open(site.links.github, "_blank"),
        keywords: "github codigo repositorios",
      },
      {
        title: "LinkedIn",
        subtitle: "Perfil profissional",
        icon: <LinkedinIcon size={15} />,
        run: () => window.open(site.links.linkedin, "_blank"),
        keywords: "linkedin rede profissional",
      },
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const nav = items
      .filter((i) => !q || i.keywords.includes(q) || i.title.toLowerCase().includes(q))
      .map((i) => ({ kind: "nav" as const, ...i }));
    const act = actions
      .filter((a) => !q || a.keywords.includes(q) || a.title.toLowerCase().includes(q))
      .map((a) => ({ kind: "action" as const, group: "Ações", ...a }));
    return [...nav, ...act];
  }, [items, actions, query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
    };
  }, [close]);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  const select = useCallback(
    (index: number) => {
      const item = results[index];
      if (!item) return;
      close();
      if (item.kind === "nav") router.push(item.href);
      else item.run();
    },
    [results, router, close],
  );

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(active);
    }
  };

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Busca e comandos"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-overlay shadow-2xl"
            initial={{ scale: 0.97, y: -8 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-subtle" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Buscar projetos, artigos, ações…"
                aria-label="Buscar"
                className="h-14 w-full bg-transparent text-sm outline-none placeholder:text-subtle"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem] text-subtle">
                ESC
              </kbd>
            </div>
            <div ref={listRef} className="max-h-[46vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-subtle">
                  Nada encontrado para “{query}”.
                </p>
              )}
              {results.map((item, i) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                return (
                  <div key={`${item.group}-${item.title}`}>
                    {showGroup && (
                      <p className="mono-label px-3 pb-1.5 pt-3">{item.group}</p>
                    )}
                    <button
                      data-index={i}
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onClick={() => select(i)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        i === active ? "bg-accent-dim text-fg" : "text-muted"
                      }`}
                    >
                      <span className="text-subtle">
                        {item.kind === "action" ? item.icon : <ArrowUpRight size={15} aria-hidden />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm">{item.title}</span>
                        <span className="block truncate text-xs text-subtle">{item.subtitle}</span>
                      </span>
                      {i === active && (
                        <kbd className="font-mono text-[0.65rem] text-subtle">↵</kbd>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
