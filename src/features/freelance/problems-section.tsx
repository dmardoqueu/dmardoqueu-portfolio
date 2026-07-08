"use client";

import { motion, useReducedMotion } from "motion/react";
import { CornerDownRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { problems } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function ProblemsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="problemas" aria-label="Problemas que resolvo" className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
      <SectionHeading
        index="01"
        label="Problemas que resolvo"
        title={
          <>
            Você não precisa de código. <br className="hidden sm:block" />
            Precisa de <em>solução</em>.
          </>
        }
        description="Todo projeto começa com uma dor real. Se alguma destas for a sua, é exatamente o tipo de problema que eu resolvo."
      />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((problem, i) => (
          <motion.article
            key={problem.pain}
            className="group relative bg-bg p-7 transition-colors duration-500 hover:bg-raised sm:p-8"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    clipPath:
                      i % 2 === 0
                        ? "inset(0 100% 0 0)"
                        : "inset(0 0 0 100%)",
                  }
            }
            whileInView={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, clipPath: "inset(0 0% 0 0%)" }
            }
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{
              duration: reducedMotion ? 0.2 : 0.9,
              delay: (i % 3) * 0.12,
              ease: EASE,
            }}
          >
            <span className="mono-label text-accent/70">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="display mt-4 text-2xl leading-snug">{problem.pain}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">{problem.detail}</p>
            <p className="mt-6 flex gap-2.5 border-t border-line pt-5 text-sm leading-relaxed text-fg">
              <CornerDownRight
                size={15}
                aria-hidden
                className="mt-0.5 shrink-0 text-accent transition-transform duration-500 group-hover:translate-x-1"
              />
              {problem.fix}
            </p>
            {/* fio âmbar que acende na base do card */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100"
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
