"use client";

import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { differentials } from "./data";

/**
 * Grade de diferenciais: cards que "levantam" com rotateX (perspectiva),
 * como cartões sendo virados sobre a mesa — entrada exclusiva desta seção.
 */
export function DifferentialsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label="Diferenciais" className="border-t border-line bg-raised/30">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <SectionHeading
          index="06"
          label="Diferenciais"
          title={
            <>
              O barato que sai caro <br className="hidden sm:block" />
              tem <em>alternativa</em>.
            </>
          }
          description="Qualidade de engenharia não é luxo — é o que separa um site que funciona hoje de um produto que continua funcionando daqui a dois anos."
        />

        <div className="grid gap-5 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {differentials.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: 35, y: 40, transformOrigin: "bottom" }
                }
                whileInView={
                  reducedMotion ? { opacity: 1 } : { opacity: 1, rotateX: 0, y: 0 }
                }
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{
                  type: "spring",
                  stiffness: 80,
                  damping: 15,
                  delay: (i % 3) * 0.1,
                }}
                className="group flex gap-4 rounded-xl border border-line bg-bg p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="mt-0.5 text-accent transition-all duration-500 group-hover:drop-shadow-[0_0_10px_var(--glow)]">
                  <Icon size={20} strokeWidth={1.6} aria-hidden />
                </div>
                <div>
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
