import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import { Reveal } from "@/components/effects/reveal";
import { ProjectsExplorer } from "@/features/projects/projects-explorer";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Todos os meus projetos — web apps, APIs, arquitetura, mobile e IA — com estudo de caso completo: problema, solução, arquitetura e aprendizados.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-28 pt-36 lg:px-12">
      <Reveal>
        <p className="mono-label mb-6 text-accent">Índice — {projects.length} projetos</p>
        <h1 className="display max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
          Trabalho é <em>argumento</em>
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-muted">
          Cada projeto abaixo é um estudo de caso completo: o problema que existia, a solução que
          construí, a arquitetura por trás e o que aprendi no caminho.
        </p>
      </Reveal>
      <div className="mt-16">
        <ProjectsExplorer projects={projects} />
      </div>
    </div>
  );
}
