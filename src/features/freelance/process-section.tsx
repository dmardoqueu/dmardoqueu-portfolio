"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProcessSection() {
  const trackRef = useRef<HTMLOListElement>(null);
  const reducedMotion = useReducedMotion();

  // linha central que se preenche conforme o scroll atravessa a timeline
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 70%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="processo" aria-label="Processo de trabalho" className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
      <SectionHeading
        index="03"
        label="Processo de trabalho"
        title={
          <>
            Sem surpresas: você sabe <br className="hidden sm:block" />
            <em>exatamente</em> o que acontece.
          </>
        }
        description="Sete etapas, todas com entregas visíveis. Da primeira conversa ao suporte pós-lançamento, o processo é transparente de ponta a ponta."
      />

      <ol ref={trackRef} className="relative mx-auto max-w-3xl">
        {/* trilho + preenchimento animado */}
        <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-line sm:left-1/2" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-accent sm:left-1/2"
          style={reducedMotion ? { scaleY: 1 } : { scaleY: progress }}
        />

        {processSteps.map((step, i) => {
          const left = i % 2 === 0;
          return (
            <li key={step.title} className="relative py-6 pl-10 sm:grid sm:grid-cols-2 sm:py-8 sm:pl-0">
              <motion.div
                className={left ? "sm:pr-14 sm:text-right" : "sm:col-start-2 sm:pl-14"}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: left ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: EASE }}
              >
                <p className="mono-label text-accent">
                  {String(i + 1).padStart(2, "0")} · {step.meta}
                </p>
                <h3 className="display mt-2 text-2xl sm:text-3xl">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </motion.div>

              {/* nó da timeline: acende ao entrar em cena */}
              <motion.span
                aria-hidden="true"
                className="absolute left-0 top-8 flex size-[15px] items-center justify-center sm:left-1/2 sm:top-10 sm:-translate-x-1/2"
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.15 }}
              >
                <span className="absolute inset-0 rounded-full bg-accent/20" />
                <span className="size-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--glow)]" />
              </motion.span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
