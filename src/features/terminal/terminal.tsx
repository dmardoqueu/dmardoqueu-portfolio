"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { site } from "@/config/site";

interface Line {
  type: "input" | "output";
  text: string;
}

const HELP = `comandos disponíveis:
  whoami        quem sou eu
  stack         tecnologias que uso
  projects      abre a página de projetos
  blog          abre o blog
  contact       formas de contato
  github        abre meu GitHub
  cv            baixa meu currículo
  theme         alterna claro/escuro
  clear         limpa o terminal
  exit          fecha o terminal`;

const WHOAMI = `Diôgo Mardoqueu — Full Stack Developer
${site.location}
2+ anos construindo produtos web e mobile · ex-HealthTech (EHR)
4 anos de bagagem em design antes do código`;

const STACK = `frontend  → TypeScript, React, Next.js, Vue.js, Tailwind
backend   → Node.js, AdonisJS, NestJS, Fastify, Prisma
mobile    → React Native, Expo, Flutter
data      → MySQL, PostgreSQL, MongoDB, Supabase
cloud     → AWS S3, Docker, Vercel
qualidade → Vitest, Playwright, Cypress`;

const CONTACT = `email    → ${site.email}
github   → ${site.links.github}
linkedin → ${site.links.linkedin}`;

export function Terminal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: "afterglow v1.0 — digite `help` para começar" },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("terminal:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("terminal:open", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim().toLowerCase();
      const print = (text: string) =>
        setLines((l) => [...l, { type: "input", text: raw }, { type: "output", text }]);

      switch (cmd) {
        case "":
          setLines((l) => [...l, { type: "input", text: "" }]);
          break;
        case "help":
          print(HELP);
          break;
        case "whoami":
          print(WHOAMI);
          break;
        case "stack":
          print(STACK);
          break;
        case "contact":
          print(CONTACT);
          break;
        case "projects":
          print("abrindo projetos…");
          setOpen(false);
          router.push("/projects");
          break;
        case "blog":
          print("abrindo blog…");
          setOpen(false);
          router.push("/blog");
          break;
        case "github":
          print(`abrindo ${site.links.github}…`);
          window.open(site.links.github, "_blank");
          break;
        case "cv":
          print("baixando currículo…");
          window.open(site.links.resume, "_blank");
          break;
        case "theme": {
          const light = document.documentElement.getAttribute("data-theme") === "light";
          if (light) document.documentElement.removeAttribute("data-theme");
          else document.documentElement.setAttribute("data-theme", "light");
          try { localStorage.setItem("theme", light ? "dark" : "light"); } catch {}
          print(`tema: ${light ? "escuro" : "claro"}`);
          break;
        }
        case "clear":
          setLines([]);
          break;
        case "exit":
          setOpen(false);
          break;
        case "sudo":
        case "sudo su":
          print("permissão negada: nem tudo se resolve com sudo :)");
          break;
        default:
          print(`comando não encontrado: ${cmd} — tente \`help\``);
      }
    },
    [router],
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/50 px-4 pb-[8vh] backdrop-blur-sm sm:items-center sm:pb-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal interativo"
            className="flex h-[420px] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line-strong bg-[oklch(0.12_0.004_80)] shadow-2xl"
            initial={{ scale: 0.97, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.focus();
            }}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
              <p className="font-mono text-[0.7rem] tracking-wider text-subtle">
                diogo@afterglow — zsh
              </p>
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar terminal"
                className="text-subtle transition-colors hover:text-fg"
              >
                <X size={14} aria-hidden />
              </button>
            </div>
            <div
              ref={scrollRef}
              className="flex-1 space-y-1.5 overflow-y-auto p-4 font-mono text-[0.8rem] leading-relaxed"
            >
              {lines.map((line, i) =>
                line.type === "input" ? (
                  <p key={i} className="text-[oklch(0.9_0.01_90)]">
                    <span className="text-accent">❯</span> {line.text}
                  </p>
                ) : (
                  <pre key={i} className="whitespace-pre-wrap text-[oklch(0.65_0.015_85)]">
                    {line.text}
                  </pre>
                ),
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  run(input);
                  setInput("");
                }}
                className="flex items-center gap-2"
              >
                <span className="text-accent">❯</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  aria-label="Comando do terminal"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="w-full bg-transparent text-[oklch(0.9_0.01_90)] caret-[var(--accent)] outline-none"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
