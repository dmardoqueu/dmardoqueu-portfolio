import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { getFeaturedProjects, getProjects } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/effects/reveal";
import { ProjectCard } from "./project-card";

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const rest = getProjects().filter((p) => !p.featured).slice(0, 2);
  const [first, second, ...others] = featured;

  return (
    <section id="trabalhos" aria-labelledby="trabalhos-titulo" className="mx-auto max-w-[1200px] px-6 pb-14 pt-16 sm:pb-20 sm:pt-20 lg:px-12">
      <SectionHeading
        index="01"
        label="Trabalhos selecionados"
        title={
          <span id="trabalhos-titulo">
            Projetos com <em>propósito</em>
          </span>
        }
        description="Cada projeto aqui existe para responder uma pergunta — de arquitetura, de produto ou de ofício. Estes são os que melhor contam essa história."
      />

      {/* Grid assimétrico: dois heroes, depois pares */}
      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-12">
        {first && (
          <Reveal className="sm:col-span-7">
            <ProjectCard project={first} large />
          </Reveal>
        )}
        {second && (
          <Reveal className="sm:col-span-5 sm:mt-24" delay={0.1}>
            <ProjectCard project={second} large />
          </Reveal>
        )}
        {[...others, ...rest].map((project, i) => (
          <Reveal key={project.slug} className="sm:col-span-6" delay={(i % 2) * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-[0.75rem] tracking-[0.15em] text-muted transition-colors hover:text-accent"
        >
          VER TODOS OS PROJETOS
          <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
}
