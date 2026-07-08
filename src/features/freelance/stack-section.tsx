"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { StackDomain } from "@/types";
import { SectionHeading } from "@/components/ui/section-heading";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Stack em abas por domínio: indicador que desliza (layoutId) e chips
 * que entram em cascata a cada troca — navegável por teclado (setas).
 */
export function FreelanceStackSection({ domains }: { domains: StackDomain[] }) {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const baseId = useId();
  const current = domains[active];

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      e.key === "ArrowRight"
        ? (active + 1) % domains.length
        : (active - 1 + domains.length) % domains.length;
    setActive(next);
    document.getElementById(`${baseId}-tab-${next}`)?.focus();
  };

  return (
    <section id="stack" aria-label="Stack tecnológica" className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
      <SectionHeading
        index="05"
        label="Stack tecnológica"
        title={
          <>
            Ferramentas modernas, <br className="hidden sm:block" />
            escolhidas por <em>critério</em>.
          </>
        }
        description="Cada tecnologia aqui foi usada em projeto real — nada de lista decorativa. A escolha certa depende do seu problema, não da moda."
      />

      <div
        role="tablist"
        aria-label="Domínios da stack"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-1 border-b border-line"
      >
        {domains.map((domain, i) => {
          const selected = i === active;
          return (
            <button
              key={domain.domain}
              id={`${baseId}-tab-${i}`}
              role="tab"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative px-4 py-3 font-mono text-[0.72rem] uppercase tracking-wider transition-colors ${
                selected ? "text-accent" : "text-subtle hover:text-fg"
              }`}
            >
              {domain.label}
              {selected && (
                <motion.span
                  layoutId="stack-tab-indicator"
                  className="absolute inset-x-2 -bottom-px h-0.5 bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-live="polite" className="min-h-[220px] pt-10">
        <AnimatePresence mode="wait">
          <motion.ul
            key={current.domain}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              show: { transition: { staggerChildren: reducedMotion ? 0 : 0.055 } },
              hidden: {},
            }}
          >
            {current.items.map((item) => (
              <motion.li
                key={item.name}
                variants={{
                  hidden: { opacity: 0, y: reducedMotion ? 0 : 14 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: reducedMotion ? 0.15 : 0.5, ease: EASE },
                  },
                }}
                className="rounded-lg border border-line bg-raised px-5 py-4 transition-colors hover:border-accent/40"
              >
                <p className="text-sm font-medium">{item.name}</p>
                {item.note && (
                  <p className="mt-1 text-[0.8rem] leading-relaxed text-subtle">{item.note}</p>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
