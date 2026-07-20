"use client";

import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { journey } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Linha do tempo pós-contratação: trilho horizontal que se desenha e
 * fases que emergem em sequência. Scroll horizontal com snap no mobile.
 */
export function JourneySection() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label="Linha do tempo do projeto" className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
      <SectionHeading
        index="07"
        label="Linha do tempo"
        title={
          <>
            Fechou o projeto. <br className="hidden sm:block" />
            <em>E agora?</em>
          </>
        }
        description="Um sistema de porte médio, da assinatura ao lançamento, em cerca de oito semanas — com você acompanhando cada uma delas. Prazos exatos vão na proposta."
      />

      <div className="relative">
        {/* trilho que se desenha atravessando as fases (desktop) */}
        <motion.span
          aria-hidden="true"
          className="absolute left-0 right-0 top-[9px] hidden h-px origin-left bg-gradient-to-r from-accent via-accent/50 to-line lg:block"
          initial={{ scaleX: reducedMotion ? 1 : 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1.4, ease: EASE }}
        />

        <ol className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {journey.map((phase, i) => (
            <motion.li
              key={phase.phase}
              className="min-w-[240px] snap-start lg:min-w-0"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
            >
              <span
                aria-hidden="true"
                className="mb-5 hidden size-[19px] items-center justify-center rounded-full border border-accent/50 bg-bg lg:flex"
              >
                <span className="size-[7px] rounded-full bg-accent" />
              </span>
              <p className="mono-label text-accent">{phase.period}</p>
              <h3 className="mt-2 font-medium">{phase.phase}</h3>
              <ul className="mt-3 space-y-2">
                {phase.items.map((item) => (
                  <li key={item} className="flex gap-2 text-[0.82rem] leading-relaxed text-muted">
                    <Check size={13} aria-hidden className="mt-0.5 shrink-0 text-accent/70" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
