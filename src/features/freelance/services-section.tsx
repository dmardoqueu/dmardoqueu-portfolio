"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "./data";

/**
 * Card com "spotlight": um brilho radial âmbar segue o cursor via CSS
 * custom properties — zero re-render, desligado em telas touch.
 */
function ServiceCard({ service, index }: { service: (typeof services)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const Icon = service.icon;

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.95 }}
      whileInView={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { type: "spring", stiffness: 90, damping: 16, delay: (index % 4) * 0.08 }
      }
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        className="group relative h-full overflow-hidden rounded-xl border border-line bg-raised p-6 transition-colors duration-500 hover:border-accent/40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(220px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--accent-dim), transparent 70%)",
          }}
        />
        <div className="relative">
          <div className="flex size-11 items-center justify-center rounded-lg border border-line bg-bg text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
            <Icon size={20} strokeWidth={1.6} aria-hidden />
          </div>
          <h3 className="mt-5 text-lg font-medium transition-colors group-hover:text-accent">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
          <p className="mt-5 font-mono text-[0.66rem] uppercase tracking-wider text-subtle">
            {service.stack.join(" · ")}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section id="servicos" aria-label="Serviços" className="border-t border-line bg-raised/30">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <SectionHeading
          index="02"
          label="Serviços"
          title={
            <>
              Do primeiro pixel <br className="hidden sm:block" />
              ao <em>deploy</em> em produção.
            </>
          }
          description="Um único responsável por design, código, infraestrutura e entrega — sem intermediários, sem ruído de comunicação."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
