import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";
import { ProjectThumb } from "@/components/ui/project-thumb";
import { Tag } from "@/components/ui/tag";
import { cn } from "@/lib/utils";

export const categoryLabels: Record<Project["category"], string> = {
  web: "Web App",
  backend: "Back-end",
  mobile: "Mobile",
  ai: "IA",
  arquitetura: "Arquitetura",
};

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      aria-label={`${project.title} — ${project.tagline}`}
    >
      <article>
        <div className="relative overflow-hidden rounded-xl">
          <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
            <ProjectThumb project={project} className={cn(large ? "aspect-[16/10]" : "aspect-[16/10]")} />
          </div>
          <div className="absolute right-4 top-4 flex size-9 translate-y-1 items-center justify-center rounded-full border border-line bg-bg/70 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={15} className="text-accent" aria-hidden />
          </div>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-3">
              <h3 className={cn("font-medium transition-colors group-hover:text-accent", large ? "text-xl sm:text-2xl" : "text-lg")}>
                {project.title}
              </h3>
              <span className="font-mono text-[0.68rem] tracking-wider text-subtle">{project.year}</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.tagline}</p>
          </div>
          <Tag className="mt-1 shrink-0">{categoryLabels[project.category]}</Tag>
        </div>
        {large && (
          <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Tecnologias">
            {project.stack.slice(0, 5).map((tech) => (
              <span key={tech} className="font-mono text-[0.68rem] tracking-wide text-subtle">
                {tech}
                <span className="ml-1.5 text-accent/40">/</span>
              </span>
            ))}
          </div>
        )}
      </article>
    </Link>
  );
}
