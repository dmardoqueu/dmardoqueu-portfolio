import { BookOpen, ChevronDown, Compass } from "lucide-react";
import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/effects/reveal";

const statusLabel: Record<string, string> = {
  "in-progress": "EM ANDAMENTO",
  next: "PRÓXIMO",
  done: "CONCLUÍDO",
};

export function NowSection() {
  return (
    <section aria-labelledby="now-titulo" className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:px-12">
      <SectionHeading
        index="05"
        label="Agora"
        title={
          <span id="now-titulo">
            Sempre em <em>construção</em>
          </span>
        }
        description="O que estou estudando neste momento, para onde estou indo e o caminho já percorrido."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Estudando agora */}
        <Reveal>
          <div className="h-full rounded-2xl border border-line bg-raised p-7 sm:p-9">
            <p className="mono-label mb-7 flex items-center gap-2">
              <BookOpen size={13} aria-hidden />
              Atualmente estudando
            </p>
            <ul className="space-y-6">
              {profile.now.studying.map((item) => (
                <li key={item.topic} className="group">
                  <p className="flex items-center gap-3 text-base font-medium">
                    <span className="relative flex size-2" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-2 rounded-full bg-accent" />
                    </span>
                    {item.topic}
                  </p>
                  <p className="mt-1.5 pl-5 text-sm leading-relaxed text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Roadmap */}
        <Reveal delay={0.1}>
          <div className="h-full rounded-2xl border border-line bg-raised p-7 sm:p-9">
            <p className="mono-label mb-7 flex items-center gap-2">
              <Compass size={13} aria-hidden />
              Roadmap profissional
            </p>
            <ol className="space-y-5">
              {profile.now.roadmap.map((item, i) => (
                <li key={item.milestone} className="flex items-start gap-4">
                  <span className="mt-0.5 font-mono text-[0.68rem] text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.milestone}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[0.6rem] tracking-wider ${
                      item.status === "in-progress"
                        ? "border-accent/50 text-accent"
                        : "border-line text-subtle"
                    }`}
                  >
                    {statusLabel[item.status] ?? item.status}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>

      {/* Certificados — details nativo: acessível e sem JS */}
      <Reveal className="mt-8">
        <details className="group rounded-2xl border border-line bg-raised open:pb-4">
          <summary className="flex cursor-pointer list-none items-center justify-between p-7 sm:p-9 sm:py-7 [&::-webkit-details-marker]:hidden">
            <span className="mono-label">Cursos & certificações — {profile.certificates.length}</span>
            <ChevronDown size={16} className="text-subtle transition-transform duration-300 group-open:rotate-180" aria-hidden />
          </summary>
          <ul className="grid gap-x-8 gap-y-3 px-7 sm:grid-cols-2 sm:px-9">
            {profile.certificates.map((cert) => (
              <li key={`${cert.issuer}-${cert.title}`} className="flex items-baseline gap-3 border-t border-line pt-3">
                <span className="shrink-0 font-mono text-[0.65rem] tracking-wider text-accent">
                  {cert.issuer.toUpperCase()}
                </span>
                <span className="text-sm text-muted">{cert.title}</span>
              </li>
            ))}
          </ul>
        </details>
      </Reveal>
    </section>
  );
}
