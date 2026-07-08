"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { faq } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  const reducedMotion = useReducedMotion();

  return (
    <section id="faq" aria-label="Perguntas frequentes" className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading
            index="10"
            label="FAQ"
            title={
              <>
                Perguntas que todo <br className="hidden lg:block" />
                cliente <em>faz</em>.
              </>
            }
            description="Transparência antes do contrato. Se a sua dúvida não estiver aqui, é só perguntar — respondo em até 24h úteis."
          />
        </div>

        <div className="lg:pt-6">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.question}
                className="border-b border-line"
                initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: EASE }}
              >
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className={`text-base font-medium transition-colors sm:text-lg ${
                        isOpen ? "text-accent" : "group-hover:text-accent"
                      }`}
                    >
                      {item.question}
                    </span>
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className={`shrink-0 ${isOpen ? "text-accent" : "text-subtle"}`}
                    >
                      <Plus size={18} />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
