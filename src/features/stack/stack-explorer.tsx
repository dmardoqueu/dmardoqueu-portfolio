"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { StackDomain } from "@/types";

/**
 * Explorador de stack: navegação por domínio à esquerda, tecnologias
 * com contexto à direita. Cada item carrega uma nota — o "porquê",
 * não só o "o quê".
 */
export function StackExplorer({ domains }: { domains: StackDomain[] }) {
  const [activeDomain, setActiveDomain] = useState(domains[0].domain);
  const current = domains.find((d) => d.domain === activeDomain) ?? domains[0];

  return (
    <div className="grid gap-10 rounded-2xl border border-line bg-raised p-6 sm:p-10 lg:grid-cols-[240px_1fr]">
      {/* Navegação por domínio */}
      <nav aria-label="Domínios da stack" className="flex flex-row flex-wrap gap-1 lg:flex-col">
        {domains.map((d) => {
          const isActive = d.domain === activeDomain;
          return (
            <button
              key={d.domain}
              onClick={() => setActiveDomain(d.domain)}
              aria-pressed={isActive}
              className={`group flex items-center gap-3 rounded-lg px-4 py-2.5 text-left transition-colors ${
                isActive ? "bg-accent-dim text-fg" : "text-muted hover:text-fg"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-px transition-all duration-300 ${
                  isActive ? "w-5 bg-accent" : "w-2.5 bg-line-strong group-hover:w-4"
                }`}
              />
              <span className="text-sm font-medium">{d.label}</span>
              <span className="ml-auto font-mono text-[0.65rem] text-subtle">
                {String(d.items.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Itens do domínio ativo */}
      <div className="min-h-[320px]">
        <AnimatePresence mode="wait">
          <motion.ul
            key={current.domain}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="divide-y divide-[var(--border)]"
          >
            {current.items.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[0.65rem] text-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base font-medium transition-colors group-hover:text-accent">
                    {item.name}
                  </span>
                </span>
                {item.note && (
                  <span className="pl-8 text-sm text-subtle sm:pl-0 sm:text-right">{item.note}</span>
                )}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
