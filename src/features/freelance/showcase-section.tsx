"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { ProjectThumb } from "@/components/ui/project-thumb";
import { Tag } from "@/components/ui/tag";
import { GithubIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { categoryLabels } from "@/features/projects/project-card";

type Filter = "all" | ProjectCategory;

/** Card com tilt 3D sutil (mouse) — cada projeto vira um "objeto" físico. */
function TiltCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 20 });
  const sry = useSpring(ry, { stiffness: 180, damping: 20 });

  const onMove = (e: React.PointerEvent) => {
    if (reducedMotion || e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - rect.left) / rect.width - 0.5) * 7);
    rx.set(((e.clientY - rect.top) / rect.height - 0.5) * -7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      className="group h-full"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-raised transition-colors duration-500 group-hover:border-accent/40">
        <Link
          href={`/projects/${project.slug}`}
          className="relative block"
          aria-label={`Ver case completo de ${project.title}`}
        >
          <ProjectThumb project={project} className="aspect-[16/10] rounded-none border-0" />
          <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <span className="flex items-center gap-1.5 font-mono text-[0.7rem] tracking-widest text-white">
              VER CASE COMPLETO <ArrowUpRight size={13} aria-hidden />
            </span>
          </span>
        </Link>
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-medium transition-colors group-hover:text-accent">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{project.tagline}</p>
            </div>
            <Tag className="mt-0.5 shrink-0">{categoryLabels[project.category]}</Tag>
          </div>
          <p className="mt-3 line-clamp-2 text-[0.83rem] leading-relaxed text-subtle">
            {project.description}
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <p className="font-mono text-[0.64rem] uppercase tracking-wider text-subtle">
              {project.stack.slice(0, 3).join(" · ")}
            </p>
            <div className="flex items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Código de ${project.title} no GitHub`}
                  className="text-subtle transition-colors hover:text-accent"
                >
                  <GithubIcon size={15} />
                </a>
              )}
              {project.deploy && (
                <a
                  href={project.deploy}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Demo de ${project.title}`}
                  className="text-subtle transition-colors hover:text-accent"
                >
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function ShowcaseSection({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const reducedMotion = useReducedMotion();

  const filters = useMemo<{ value: Filter; label: string }[]>(() => {
    const cats = [...new Set(projects.map((p) => p.category))];
    return [
      { value: "all", label: "Todos" },
      ...cats.map((c) => ({ value: c, label: categoryLabels[c] })),
    ];
  }, [projects]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === "all" || p.category === filter;
      const matchesQuery =
        !q || [p.title, p.tagline, p.description, ...p.stack].join(" ").toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [projects, filter, query]);

  return (
    <section id="projetos" aria-label="Projetos e cases" className="border-t border-line bg-raised/30">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <SectionHeading
          index="04"
          label="Projetos & cases"
          title={
            <>
              Prova, não promessa: <br className="hidden sm:block" />
              trabalho em <em>produção</em>.
            </>
          }
          description="Cada projeto tem uma página de case completa — contexto, problema, solução, arquitetura, desafios e o que ficou de aprendizado."
        />

        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  aria-pressed={active}
                  className="relative rounded-full px-4 py-1.5 font-mono text-[0.7rem] tracking-wider transition-colors"
                >
                  {active && (
                    <motion.span
                      layoutId="showcase-filter"
                      className="absolute inset-0 rounded-full border border-accent bg-accent-dim"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className={`relative ${active ? "text-accent" : "text-muted hover:text-fg"}`}>
                    {f.label.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="relative sm:w-64">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" aria-hidden />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por tecnologia…"
              aria-label="Buscar projetos"
              className="w-full rounded-full border border-line bg-bg py-2.5 pl-10 pr-4 text-sm transition-colors placeholder:text-subtle focus:border-accent focus:outline-none"
            />
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="rounded-xl border border-line bg-bg p-10 text-center text-sm text-muted">
            Nenhum projeto encontrado para “{query}”.
          </p>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 36, rotate: i % 2 ? 1.2 : -1.2 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 110, damping: 18 }}
                >
                  <TiltCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/projects"
            className="link-underline inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            Ver o portfólio completo <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
