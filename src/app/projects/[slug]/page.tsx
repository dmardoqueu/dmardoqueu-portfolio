import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { getAdjacentProjects, getProject, getProjects } from "@/lib/content";
import { site } from "@/config/site";
import { Reveal } from "@/components/effects/reveal";
import { ProjectThumb } from "@/components/ui/project-thumb";
import { ButtonLink } from "@/components/ui/button";
import { Tag } from "@/components/ui/tag";
import { categoryLabels } from "@/features/projects/project-card";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      type: "article",
    },
  };
}

function CaseBlock({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal as="section" className="grid gap-6 border-t border-line py-12 sm:grid-cols-[200px_1fr] sm:py-16">
      <div>
        <p className="mono-label text-accent">{label}</p>
        <h2 className="display mt-2 text-2xl">{title}</h2>
      </div>
      <div className="max-w-2xl text-base leading-relaxed text-muted">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.description,
    author: { "@type": "Person", name: site.fullName },
    programmingLanguage: project.stack,
    ...(project.github ? { codeRepository: project.github } : {}),
  };

  return (
    <article className="mx-auto max-w-[1200px] px-6 pb-28 pt-36 lg:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Reveal>
        <Link
          href="/projects"
          className="group mb-10 inline-flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.15em] text-subtle transition-colors hover:text-accent"
        >
          <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" aria-hidden />
          TODOS OS PROJETOS
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <Tag>{categoryLabels[project.category]}</Tag>
          <span className="font-mono text-[0.7rem] tracking-wider text-subtle">{project.year}</span>
        </div>
        <h1 className="display mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">{project.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.github && (
            <ButtonLink href={project.github} variant="ghost" external>
              <GithubIcon size={15} /> Código no GitHub
            </ButtonLink>
          )}
          {project.deploy && (
            <ButtonLink href={project.deploy} external>
              <ExternalLink size={15} aria-hidden /> Ver ao vivo
            </ButtonLink>
          )}
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <ProjectThumb project={project} className="aspect-[21/9]" />
      </Reveal>

      {/* Meta técnica */}
      <Reveal className="mt-14 grid gap-8 rounded-2xl border border-line bg-raised p-7 sm:grid-cols-3 sm:p-9">
        <div className="sm:col-span-2">
          <p className="mono-label mb-3">Visão geral</p>
          <p className="leading-relaxed text-muted">{project.description}</p>
        </div>
        <div>
          <p className="mono-label mb-3">Stack</p>
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className="mt-14">
        <CaseBlock label="01 — Contexto" title="O problema">
          <p>{project.problem}</p>
        </CaseBlock>

        <CaseBlock label="02 — Resposta" title="A solução">
          <p>{project.solution}</p>
        </CaseBlock>

        {project.architecture.length > 0 && (
          <CaseBlock label="03 — Estrutura" title="Arquitetura">
            <ul className="space-y-3">
              {project.architecture.map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="mt-0.5 shrink-0 font-mono text-[0.7rem] text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </CaseBlock>
        )}

        {project.challenges.length > 0 && (
          <CaseBlock label="04 — Atrito" title="Desafios">
            <ul className="space-y-3">
              {project.challenges.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </CaseBlock>
        )}

        {project.learnings.length > 0 && (
          <CaseBlock label="05 — Síntese" title="Aprendizados">
            <ul className="space-y-3">
              {project.learnings.map((item, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </CaseBlock>
        )}
      </div>

      {/* Navegação prev/next */}
      <nav aria-label="Outros projetos" className="mt-8 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="group rounded-xl border border-line p-6 transition-colors hover:border-accent/50">
            <p className="mono-label mb-2 flex items-center gap-2">
              <ArrowLeft size={12} aria-hidden /> Anterior
            </p>
            <p className="font-medium transition-colors group-hover:text-accent">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="group rounded-xl border border-line p-6 text-right transition-colors hover:border-accent/50">
            <p className="mono-label mb-2 flex items-center justify-end gap-2">
              Próximo <ArrowRight size={12} aria-hidden />
            </p>
            <p className="font-medium transition-colors group-hover:text-accent">{next.title}</p>
          </Link>
        )}
      </nav>
    </article>
  );
}
