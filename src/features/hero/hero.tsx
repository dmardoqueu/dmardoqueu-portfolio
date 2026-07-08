"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/effects/magnetic";
import { TypedLabel } from "./typed-label";

interface HeroProps {
  line1: string;
  emphasis: string;
  line2: string;
  sub: string;
  availability: string;
  ticker: string[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ line1, emphasis, line2, sub, availability, ticker }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 800], [0, reducedMotion ? 0 : -48]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reducedMotion ? 0 : 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      aria-label="Apresentação"
      className="relative flex min-h-svh flex-col overflow-hidden"
    >
      <motion.div
        style={{ y: parallax }}
        className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-6 pb-14 pt-28 lg:px-12"
      >
        <TypedLabel
          text={`FULL STACK DEVELOPER — ${site.location.toUpperCase()}`}
          className="mb-8 block"
        />

        <h1 className="display text-[clamp(2.6rem,8vw,6.5rem)]">
          <motion.span className="block overflow-hidden" {...rise(0.15)}>
            {line1}
          </motion.span>
          <motion.span className="block overflow-hidden" {...rise(0.28)}>
            <em>{emphasis}</em>,
          </motion.span>
          <motion.span className="block overflow-hidden" {...rise(0.41)}>
            {line2}
          </motion.span>
        </h1>

        <motion.p className="mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg" {...rise(0.55)}>
          {sub}
        </motion.p>

        <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...rise(0.68)}>
          <Magnetic>
            <ButtonLink href="/projects">Ver projetos</ButtonLink>
          </Magnetic>
          <Magnetic>
            <ButtonLink href={site.links.github} variant="ghost" external>
              <GithubIcon size={16} />
              GitHub
            </ButtonLink>
          </Magnetic>
          <Magnetic>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex size-11 items-center justify-center rounded-full border border-line-strong text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon size={16} />
            </a>
          </Magnetic>
        </motion.div>

        <motion.p className="mt-10 flex items-center gap-2.5 font-mono text-[0.72rem] tracking-widest text-subtle" {...rise(0.8)}>
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {availability.toUpperCase()}
        </motion.p>
      </motion.div>

      {/* Ticker de tecnologias — no fluxo do layout, nunca sobrepõe o conteúdo */}
      <motion.div
        className="border-t border-line py-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        aria-hidden="true"
      >
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex shrink-0 animate-marquee gap-10 pr-10 motion-reduce:animate-none">
            {[...ticker, ...ticker].map((tech, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-[0.7rem] tracking-[0.2em] text-subtle">
                {tech.toUpperCase()} <span className="ml-9 text-accent/50">·</span>
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#trabalhos"
        aria-label="Rolar para os projetos"
        className="absolute bottom-20 right-6 hidden text-subtle transition-colors hover:text-accent lg:right-12 lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: reducedMotion ? 0 : [0, 6, 0] }}
        transition={{
          opacity: { delay: 1.3, duration: 0.6 },
          y: { repeat: Infinity, duration: 2.2, ease: "easeInOut", delay: 1.3 },
        }}
      >
        <ArrowDown size={18} aria-hidden />
      </motion.a>
    </section>
  );
}
