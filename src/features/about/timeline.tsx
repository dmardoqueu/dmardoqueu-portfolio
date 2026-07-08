"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TimelineItem {
  year: string;
  title: string;
  detail: string;
}

/** Timeline vertical interativa: clique/foco expande o detalhe de cada marco. */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const [active, setActive] = useState(items.length - 1);

  return (
    <div className="lg:sticky lg:top-28">
      <p className="mono-label mb-6">Linha do tempo</p>
      <ol className="relative border-l border-line pl-6">
        {items.map((item, i) => {
          const isActive = i === active;
          return (
            <li key={item.year} className="relative pb-7 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute -left-[29px] top-1.5 size-2 rounded-full transition-all duration-300 ${
                  isActive ? "scale-125 bg-accent shadow-[0_0_12px_var(--glow)]" : "bg-line-strong"
                }`}
              />
              <button
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="block w-full text-left"
              >
                <span className="flex items-baseline gap-3">
                  <span className={`font-mono text-[0.72rem] tracking-widest transition-colors ${isActive ? "text-accent" : "text-subtle"}`}>
                    {item.year}
                  </span>
                  <span className={`text-sm font-medium transition-colors ${isActive ? "text-fg" : "text-muted"}`}>
                    {item.title}
                  </span>
                </span>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      className="block overflow-hidden"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="block pt-2 text-sm leading-relaxed text-muted">
                        {item.detail}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
