"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";
import { trustStats } from "./data";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Palavra que "acende" como fósforo: blur + tracking assentando no lugar. */
function IgniteWord({ children, delay }: { children: string; delay: number }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.span
      className="inline-block whitespace-pre"
      initial={
        reducedMotion
          ? { opacity: 0 }
          : { opacity: 0, filter: "blur(10px)", letterSpacing: "0.08em", y: 10 }
      }
      animate={
        reducedMotion
          ? { opacity: 1 }
          : { opacity: 1, filter: "blur(0px)", letterSpacing: "0em", y: 0 }
      }
      transition={{ duration: reducedMotion ? 0.2 : 1, delay, ease: EASE }}
    >
      {children}
    </motion.span>
  );
}

/** Contador que sobe com física de mola quando entra na viewport. */
function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reducedMotion = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => spring.on("change", (v) => setDisplay(Math.round(v))), [spring]);

  return (
    <span ref={ref} className="tabular-nums">
      {reducedMotion ? value : display}
      {suffix}
    </span>
  );
}

/** Blueprint animado: arcos que se desenham + varredura de radar contínua. */
function SignalField() {
  const reducedMotion = useReducedMotion();
  return (
    <svg
      viewBox="0 0 600 600"
      aria-hidden="true"
      className="pointer-events-none absolute -right-40 top-1/2 hidden w-[560px] -translate-y-1/2 opacity-70 lg:block xl:-right-20"
    >
      {[110, 170, 230, 290].map((r, i) => (
        <motion.circle
          key={r}
          cx="300"
          cy="300"
          r={r}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeDasharray={i % 2 ? "4 10" : undefined}
          opacity={0.34 - i * 0.07}
          initial={reducedMotion ? undefined : { pathLength: 0, rotate: -40 }}
          animate={reducedMotion ? undefined : { pathLength: 1, rotate: 0 }}
          transition={{ duration: 1.6, delay: 0.4 + i * 0.18, ease: EASE }}
        />
      ))}
      {!reducedMotion && (
        <motion.g
          style={{ transformOrigin: "300px 300px" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          <line
            x1="300"
            y1="300"
            x2="300"
            y2="24"
            stroke="url(#sweep)"
            strokeWidth="1.5"
          />
          <circle cx="300" cy="86" r="3" fill="var(--accent)" />
        </motion.g>
      )}
      <circle cx="300" cy="300" r="4" fill="var(--accent)" />
      <defs>
        <linearGradient id="sweep" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function FreelanceHero() {
  const reducedMotion = useReducedMotion();

  const headline: { text: string; em?: boolean }[][] = [
    [{ text: "Software sob medida " }],
    [{ text: "que faz seu negócio " }],
    [{ text: "vender ", em: true }, { text: "mais." }],
  ];

  let wordIndex = 0;

  return (
    <section
      aria-label="Apresentação dos serviços"
      className="relative overflow-hidden"
    >
      {/* fundo: malha técnica discreta + glow âmbar inferior */}
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:72px_72px] opacity-[0.22] [mask-image:radial-gradient(75%_70%_at_50%_35%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(60%_100%_at_50%_100%,var(--glow),transparent_70%)]"
      />
      <SignalField />

      <div className="relative mx-auto flex min-h-svh w-full max-w-[1200px] flex-col justify-center px-6 pb-16 pt-32 lg:px-12">
        <motion.p
          className="mono-label mb-8 flex items-center gap-3 text-accent"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            aria-hidden="true"
            className="inline-block h-px w-10 origin-left bg-accent"
            initial={{ scaleX: reducedMotion ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          />
          Desenvolvimento web & mobile freelancer
        </motion.p>

        <h1 className="display max-w-4xl text-[clamp(2.7rem,7.5vw,6rem)]">
          {headline.map((line, li) => (
            <span key={li} className="block">
              {line.map((part) =>
                part.text.split(/(?<= )/).map((word) => {
                  const delay = 0.15 + wordIndex++ * 0.09;
                  return part.em ? (
                    <em key={word + delay}>
                      <IgniteWord delay={delay}>{word}</IgniteWord>
                    </em>
                  ) : (
                    <IgniteWord key={word + delay} delay={delay}>
                      {word}
                    </IgniteWord>
                  );
                }),
              )}
            </span>
          ))}
        </h1>

        <motion.p
          className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: EASE }}
        >
          Landing pages, sistemas web, APIs e aplicativos — projetados,
          desenvolvidos e entregues por um único responsável, com a qualidade
          de quem constrói software do qual a saúde de pacientes depende.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15, ease: EASE }}
        >
          <ButtonLink
            href="#orcamento"
            className="group relative overflow-hidden"
          >
            {/* varredura de brilho no hover — microinteração própria desta página */}
            <span
              aria-hidden="true"
              className="absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] bg-white/25 transition-all duration-700 ease-out group-hover:left-[130%] motion-reduce:hidden"
            />
            Solicitar orçamento
            <ArrowUpRight size={15} aria-hidden />
          </ButtonLink>
          <ButtonLink
            href={whatsappLink(whatsappMessages.default)}
            variant="ghost"
            external
          >
            <WhatsAppIcon size={15} />
            Conversar no WhatsApp
          </ButtonLink>
          <ButtonLink href="#projetos" variant="subtle">
            Ver projetos
          </ButtonLink>
        </motion.div>

        {/* indicadores de confiança */}
        <motion.dl
          className="mt-16 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.35 }}
        >
          {trustStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="display text-3xl text-fg sm:text-4xl">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
              <dd className="mt-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-subtle">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.p
          className="mt-10 flex items-center gap-2.5 font-mono text-[0.72rem] tracking-widest text-subtle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          <MessageCircle size={13} className="text-accent" aria-hidden />
          REUNIÃO INICIAL GRATUITA · PROPOSTA EM ATÉ 48H
        </motion.p>
      </div>
    </section>
  );
}
