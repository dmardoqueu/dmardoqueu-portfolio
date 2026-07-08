"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { ProjectCard, categoryLabels } from "./project-card";

type Filter = "all" | ProjectCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "web", label: categoryLabels.web },
  { value: "backend", label: categoryLabels.backend },
  { value: "arquitetura", label: categoryLabels.arquitetura },
  { value: "mobile", label: categoryLabels.mobile },
  { value: "ai", label: categoryLabels.ai },
];

/** Índice de projetos com busca em tempo real e filtros por categoria. */
export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === "all" || p.category === filter;
      const matchesQuery =
        !q ||
        [p.title, p.tagline, p.description, ...p.stack].join(" ").toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [projects, filter, query]);

  return (
    <div>
      {/* Controles */}
      <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filtrar por categoria" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.value;
            const count =
              f.value === "all"
                ? projects.length
                : projects.filter((p) => p.category === f.value).length;
            if (count === 0) return null;
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-1.5 font-mono text-[0.7rem] tracking-wider transition-colors ${
                  active
                    ? "border-accent bg-accent-dim text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {f.label.toUpperCase()} <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="relative sm:w-64">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nome ou tecnologia…"
            aria-label="Buscar projetos"
            className="w-full rounded-full border border-line bg-raised py-2.5 pl-10 pr-4 text-sm transition-colors placeholder:text-subtle focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="rounded-xl border border-line bg-raised p-10 text-center text-sm text-muted">
          Nenhum projeto encontrado para “{query}”. Tente outra busca.
        </p>
      ) : (
        <motion.div layout className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
