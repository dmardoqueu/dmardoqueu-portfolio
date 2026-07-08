"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";
import { testimonials } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Carrossel de depoimentos com auto-avanço pausável.
 * Enquanto não houver avaliações (data.ts), exibe um convite elegante
 * para o visitante ser o próximo case — honestidade > depoimento fake.
 */
export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();
  const count = testimonials.length;

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (count < 2 || paused || reducedMotion) return;
    const id = setInterval(() => go(1), 7000);
    return () => clearInterval(id);
  }, [count, paused, reducedMotion, go]);

  return (
    <section aria-label="Depoimentos" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <SectionHeading
          index="07"
          label="Depoimentos"
          title={
            <>
              Quem contrata, <em>volta</em>.
            </>
          }
        />

        {count === 0 ? (
          <motion.div
            className="relative overflow-hidden rounded-2xl border border-dashed border-line-strong p-10 text-center sm:p-16"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Quote size={28} aria-hidden className="mx-auto text-accent/50" />
            <p className="display mx-auto mt-6 max-w-lg text-3xl sm:text-4xl">
              Este espaço está reservado para o <em>seu</em> depoimento.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
              Os primeiros projetos desta página estão em produção agora.
              Prefiro um espaço vazio a um depoimento inventado — que tal ser
              o primeiro a preenchê-lo?
            </p>
            <ButtonLink
              href={whatsappLink(whatsappMessages.default)}
              variant="ghost"
              external
              className="mt-8"
            >
              Começar meu projeto
            </ButtonLink>
          </motion.div>
        ) : (
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-line bg-bg p-10 sm:p-14">
              <Quote size={26} aria-hidden className="text-accent/50" />
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: reducedMotion ? 0 : 48 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: reducedMotion ? 0 : -48 * direction }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mt-6"
                >
                  <p className="display max-w-3xl text-2xl leading-snug sm:text-3xl">
                    “{testimonials[index].quote}”
                  </p>
                  <footer className="mt-6 text-sm text-muted">
                    <span className="font-medium text-fg">{testimonials[index].author}</span>
                    {" — "}
                    {testimonials[index].role}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {count > 1 && (
              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-2" role="tablist" aria-label="Escolher depoimento">
                  {testimonials.map((t, i) => (
                    <button
                      key={t.author}
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Depoimento de ${t.author}`}
                      onClick={() => {
                        setDirection(i > index ? 1 : -1);
                        setIndex(i);
                      }}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === index ? "w-8 bg-accent" : "w-3 bg-line-strong hover:bg-accent/50"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <button
                    onClick={() => go(-1)}
                    aria-label="Depoimento anterior"
                    className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft size={16} aria-hidden />
                  </button>
                  <button
                    onClick={() => go(1)}
                    aria-label="Próximo depoimento"
                    className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronRight size={16} aria-hidden />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
