"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { Check, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { calcDeadlines, calcFeatures, calcMaintenance, calcProjectTypes } from "./data";

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

/** Valor monetário que "rola" até o alvo com física de mola. */
function AnimatedPrice({ value }: { value: number }) {
  const reducedMotion = useReducedMotion();
  const mv = useMotionValue(value);
  const spring = useSpring(mv, { stiffness: 90, damping: 22 });
  const [display, setDisplay] = useState(value);

  useEffect(() => mv.set(value), [mv, value]);
  useEffect(
    () => spring.on("change", (v) => setDisplay(Math.round(v / 50) * 50)),
    [spring],
  );

  return <span className="tabular-nums">{brl.format(reducedMotion ? value : display)}</span>;
}

export function CalculatorSection() {
  const [type, setType] = useState(calcProjectTypes[0].id);
  const [features, setFeatures] = useState<string[]>([]);
  const [maintenance, setMaintenance] = useState(false);
  const [deadline, setDeadline] = useState<(typeof calcDeadlines)[number]["id"]>("normal");
  const reducedMotion = useReducedMotion();

  const toggleFeature = (id: string) =>
    setFeatures((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  const estimate = useMemo(() => {
    const base = calcProjectTypes.find((t) => t.id === type)!;
    const extras = calcFeatures.filter((f) => features.includes(f.id));
    const multiplier = calcDeadlines.find((d) => d.id === deadline)!.multiplier;
    const min = (base.min + extras.reduce((s, f) => s + f.min, 0)) * multiplier;
    const max = (base.max + extras.reduce((s, f) => s + f.max, 0)) * multiplier;
    return { min: Math.round(min / 100) * 100, max: Math.round(max / 100) * 100 };
  }, [type, features, deadline]);

  const summary = useMemo(() => {
    const t = calcProjectTypes.find((x) => x.id === type)!;
    const f = calcFeatures.filter((x) => features.includes(x.id)).map((x) => x.label);
    return [
      `Olá, Diôgo! Simulei um orçamento na sua página:`,
      `• Projeto: ${t.label}`,
      f.length ? `• Funcionalidades: ${f.join(", ")}` : null,
      maintenance ? `• Com manutenção mensal` : null,
      `• Prazo: ${calcDeadlines.find((d) => d.id === deadline)!.label.toLowerCase()}`,
      `• Faixa estimada: ${brl.format(estimate.min)} – ${brl.format(estimate.max)}`,
      `Podemos conversar?`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [type, features, maintenance, deadline, estimate]);

  const chipClass = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm transition-all duration-300",
      active
        ? "border-accent bg-accent-dim text-accent"
        : "border-line text-muted hover:border-line-strong hover:text-fg",
    );

  return (
    <section id="calculadora" aria-label="Calculadora de orçamento" className="border-t border-line bg-raised/30">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <SectionHeading
          index="09"
          label="Calculadora de orçamento"
          title={
            <>
              Quanto custa? <br className="hidden sm:block" />
              Simule em <em>30 segundos</em>.
            </>
          }
          description="Uma estimativa honesta e imediata, sem pedir seu e-mail. O valor final é fechado em proposta, depois de entender seu projeto de verdade."
        />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          {/* controles */}
          <div className="space-y-10">
            <fieldset>
              <legend className="mono-label mb-4">1 · Tipo de projeto</legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {calcProjectTypes.map((t) => {
                  const active = type === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setType(t.id)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-xl border p-4 text-left transition-all duration-300",
                        active
                          ? "border-accent bg-accent-dim"
                          : "border-line bg-bg hover:border-line-strong",
                      )}
                    >
                      <span className={cn("block text-sm font-medium", active && "text-accent")}>
                        {t.label}
                      </span>
                      {t.hint && (
                        <span className="mt-1 block text-[0.75rem] text-subtle">{t.hint}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mono-label mb-4">2 · Funcionalidades</legend>
              <div className="flex flex-wrap gap-2.5">
                {calcFeatures.map((f) => {
                  const active = features.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      onClick={() => toggleFeature(f.id)}
                      aria-pressed={active}
                      title={f.hint}
                      className={chipClass(active)}
                    >
                      {active && <Check size={13} aria-hidden className="mr-1.5 inline" />}
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-10 sm:grid-cols-2">
              <fieldset>
                <legend className="mono-label mb-4">3 · Prazo</legend>
                <div className="flex flex-wrap gap-2.5">
                  {calcDeadlines.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => setDeadline(d.id)}
                      aria-pressed={deadline === d.id}
                      title={d.hint}
                      className={chipClass(deadline === d.id)}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mono-label mb-4">4 · Pós-entrega</legend>
                <button
                  onClick={() => setMaintenance((m) => !m)}
                  aria-pressed={maintenance}
                  className={chipClass(maintenance)}
                >
                  {maintenance && <Check size={13} aria-hidden className="mr-1.5 inline" />}
                  {calcMaintenance.label}
                </button>
              </fieldset>
            </div>
          </div>

          {/* resultado */}
          <motion.aside
            aria-live="polite"
            className="lg:sticky lg:top-28 lg:self-start"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-bg p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(70%_100%_at_50%_0%,var(--glow),transparent_70%)]"
              />
              <div className="relative">
                <p className="mono-label flex items-center gap-2 text-accent">
                  <Sparkles size={13} aria-hidden />
                  Investimento estimado
                </p>
                <p className="display mt-5 text-4xl leading-tight sm:text-[2.6rem]">
                  <AnimatedPrice value={estimate.min} />
                  <span className="mx-2 text-muted">–</span>
                  <AnimatedPrice value={estimate.max} />
                </p>
                {maintenance && (
                  <p className="mt-3 font-mono text-[0.75rem] tracking-wide text-muted">
                    + {brl.format(calcMaintenance.min)}–{brl.format(calcMaintenance.max)}/mês de
                    manutenção
                  </p>
                )}
                <p className="mt-5 border-t border-line pt-5 text-[0.8rem] leading-relaxed text-subtle">
                  Estimativa inicial baseada em projetos semelhantes. A proposta
                  final — fechada e sem surpresas — sai depois de uma reunião
                  gratuita de 30 minutos.
                </p>
                <div className="mt-7 flex flex-col gap-3">
                  <ButtonLink href={whatsappLink(summary)} external className="w-full">
                    <WhatsAppIcon size={15} />
                    Enviar simulação no WhatsApp
                  </ButtonLink>
                  <ButtonLink href="#orcamento" variant="ghost" className="w-full">
                    Detalhar por formulário
                  </ButtonLink>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
