import { ArrowUpRight, GitCommitHorizontal } from "lucide-react";
import { site } from "@/config/site";
import { getGithubStats } from "@/lib/github";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/effects/reveal";
import { ContributionGraph } from "./contribution-graph";
import { formatDate } from "@/lib/utils";

/** Seção com dados vivos da API do GitHub (ISR de 1h). */
export async function GithubSection() {
  const stats = await getGithubStats();

  return (
    <section aria-labelledby="github-titulo" className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:px-12">
      <SectionHeading
        index="04"
        label="GitHub — ao vivo"
        title={
          <span id="github-titulo">
            Código em <em>movimento</em>
          </span>
        }
        description="Esta seção consome a API do GitHub em tempo real. O que você vê aqui é o estado atual do meu trabalho público."
      />

      {!stats ? (
        <Reveal>
          <p className="rounded-xl border border-line bg-raised p-8 text-sm text-muted">
            Não foi possível carregar os dados do GitHub agora — veja tudo direto em{" "}
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
              github.com/{site.githubUsername}
            </a>.
          </p>
        </Reveal>
      ) : (
        <div className="space-y-8">
          {/* Métricas */}
          <Reveal>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-[var(--border)] sm:grid-cols-4">
              {[
                { label: "Repositórios públicos", value: stats.user.publicRepos },
                { label: "Contribuições (12 meses)", value: stats.totalContributions ?? "—" },
                { label: "Linguagem principal", value: stats.languages[0]?.name ?? "—" },
                { label: "No GitHub desde", value: new Date(stats.user.createdAt).getFullYear() },
              ].map((stat) => (
                <div key={stat.label} className="bg-raised p-6 sm:p-8">
                  <dt className="mono-label">{stat.label}</dt>
                  <dd className="display mt-3 text-3xl text-accent sm:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Heatmap de contribuições */}
          {stats.contributions && (
            <Reveal>
              <div className="overflow-hidden rounded-2xl border border-line bg-raised p-6 sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <p className="mono-label flex items-center gap-2">
                    <GitCommitHorizontal size={13} aria-hidden />
                    Contribuições — últimos 12 meses
                  </p>
                </div>
                <ContributionGraph days={stats.contributions} />
              </div>
            </Reveal>
          )}

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Linguagens */}
            <Reveal className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-line bg-raised p-6 sm:p-8">
                <p className="mono-label mb-6">Linguagens nos repositórios</p>
                <ul className="space-y-4">
                  {stats.languages.slice(0, 6).map((lang) => (
                    <li key={lang.name}>
                      <div className="flex items-baseline justify-between">
                        <span className="text-sm font-medium">{lang.name}</span>
                        <span className="font-mono text-[0.68rem] text-subtle">{lang.percent}%</span>
                      </div>
                      <div className="mt-2 h-px w-full bg-[var(--border)]">
                        <div
                          className="h-px bg-accent shadow-[0_0_8px_var(--glow)]"
                          style={{ width: `${lang.percent}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Repositórios recentes */}
            <Reveal className="lg:col-span-7" delay={0.1}>
              <div className="h-full rounded-2xl border border-line bg-raised p-6 sm:p-8">
                <p className="mono-label mb-6">Atividade recente</p>
                <ul className="divide-y divide-[var(--border)]">
                  {stats.repos.slice(0, 5).map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-4 py-3.5"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-mono text-sm transition-colors group-hover:text-accent">
                            {repo.name}
                          </span>
                          {repo.description && (
                            <span className="block truncate text-xs text-subtle">{repo.description}</span>
                          )}
                        </span>
                        {repo.language && (
                          <span className="hidden font-mono text-[0.65rem] tracking-wider text-subtle sm:block">
                            {repo.language.toUpperCase()}
                          </span>
                        )}
                        <span className="font-mono text-[0.65rem] text-subtle">
                          {formatDate(repo.pushedAt)}
                        </span>
                        <ArrowUpRight size={14} className="text-subtle transition-colors group-hover:text-accent" aria-hidden />
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block font-mono text-[0.7rem] tracking-[0.15em] text-muted transition-colors hover:text-accent"
                >
                  VER PERFIL COMPLETO →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      )}
    </section>
  );
}
