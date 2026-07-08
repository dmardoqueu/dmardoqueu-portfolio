import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/effects/reveal";
import { Timeline } from "./timeline";

export function About() {
  const acts = [profile.about.act1, profile.about.act2, profile.about.act3];

  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:px-12">
      <SectionHeading
        index="02"
        label="Sobre"
        title={
          <span id="sobre-titulo">
            Do <em>design</em> ao deploy
          </span>
        }
        description="Não comecei escrevendo código — comecei desenhando. Essa ordem explica tudo o que veio depois."
      />

      <div className="grid gap-16 lg:grid-cols-12">
        {/* Narrativa em três atos */}
        <div className="space-y-14 lg:col-span-7">
          {acts.map((act, i) => (
            <Reveal key={act.label} delay={i * 0.06}>
              <article className="group grid gap-4 sm:grid-cols-[100px_1fr]">
                <p className="mono-label pt-1.5 text-accent">
                  ATO {["I", "II", "III"][i]}
                </p>
                <div>
                  <p className="mono-label mb-2">{act.label}</p>
                  <h3 className="display text-2xl sm:text-3xl">{act.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{act.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Timeline interativa */}
        <Reveal className="lg:col-span-5" delay={0.15}>
          <Timeline items={profile.timeline} />
        </Reveal>
      </div>

      {/* Experiência */}
      <div className="mt-24 grid gap-8 border-t border-line pt-14 sm:grid-cols-2">
        {profile.experience.map((exp, i) => (
          <Reveal key={exp.company} delay={i * 0.1}>
            <article className="h-full rounded-xl border border-line bg-raised p-7 transition-colors duration-300 hover:border-accent/40">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-medium">{exp.company}</h3>
                <span className="font-mono text-[0.68rem] tracking-wider text-subtle">{exp.period}</span>
              </div>
              <p className="mt-1 text-sm text-accent">{exp.role}</p>
              <p className="mt-0.5 font-mono text-[0.68rem] tracking-wider text-subtle">{exp.location.toUpperCase()}</p>
              <ul className="mt-5 space-y-2.5">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span className="mt-[0.55em] size-1 shrink-0 rounded-full bg-accent/70" aria-hidden />
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[0.68rem] tracking-wide text-subtle">
                {exp.stack.join(" · ")}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
