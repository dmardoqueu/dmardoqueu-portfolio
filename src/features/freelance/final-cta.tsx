"use client";

import { motion, useReducedMotion } from "motion/react";
import { CalendarClock, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * CTA final: display serif gigante com máscara de brilho que varre o texto
 * uma única vez ao entrar em cena — o "fósforo" acendendo de vez.
 */
export function FinalCta() {
  const reducedMotion = useReducedMotion();

  return (
    <section aria-label="Chamada final" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(55%_100%_at_50%_0%,var(--glow),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px] px-6 py-28 text-center sm:py-40 lg:px-12">
        <motion.p
          className="mono-label text-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Próximo passo
        </motion.p>

        <motion.h2
          className="display mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.8rem)]"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 1, ease: EASE }}
        >
          Sua ideia merece sair do{" "}
          <motion.em
            className="relative inline-block"
            initial={reducedMotion ? undefined : { backgroundPositionX: "120%" }}
            whileInView={reducedMotion ? undefined : { backgroundPositionX: "-20%" }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1.6, delay: 0.5, ease: EASE }}
            style={{
              backgroundImage:
                "linear-gradient(100deg, var(--accent) 42%, var(--accent-strong) 50%, var(--accent) 58%)",
              backgroundSize: "220% 100%",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            rascunho
          </motion.em>
          .
        </motion.h2>

        <motion.p
          className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          Reunião inicial gratuita, proposta em até 48h e um único responsável
          do início ao fim. O primeiro passo leva menos de um minuto.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
        >
          <ButtonLink href="#orcamento">Solicitar orçamento</ButtonLink>
          <ButtonLink href={whatsappLink(whatsappMessages.quote)} variant="ghost" external>
            <WhatsAppIcon size={15} />
            WhatsApp
          </ButtonLink>
          <ButtonLink href={`mailto:${site.email}`} variant="ghost">
            <Mail size={15} aria-hidden />
            E-mail
          </ButtonLink>
          <ButtonLink href={whatsappLink(whatsappMessages.meeting)} variant="ghost" external>
            <CalendarClock size={15} aria-hidden />
            Agendar reunião
          </ButtonLink>
        </motion.div>
      </div>
    </section>
  );
}
