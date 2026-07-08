"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { whatsappLink, whatsappMessages } from "@/lib/whatsapp";

/**
 * Botão de WhatsApp sempre visível após o hero, com balão de convite
 * que aparece uma única vez por sessão.
 */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  const [bubble, setBubble] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // convite aparece uma vez por sessão, alguns segundos após o botão
  useEffect(() => {
    if (!visible || sessionStorage.getItem("wa-bubble-seen")) return;
    const id = setTimeout(() => {
      setBubble(true);
      sessionStorage.setItem("wa-bubble-seen", "1");
    }, 2600);
    return () => clearTimeout(id);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-6 z-40 flex items-end gap-3"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: 24 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5, y: 24 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <AnimatePresence>
            {bubble && (
              <motion.div
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 16, scale: 0.9 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className="relative mb-1 max-w-[230px] rounded-2xl rounded-br-sm border border-line bg-overlay p-4 shadow-lg"
              >
                <button
                  onClick={() => setBubble(false)}
                  aria-label="Fechar mensagem"
                  className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full border border-line bg-raised text-subtle transition-colors hover:text-fg"
                >
                  <X size={11} aria-hidden />
                </button>
                <p className="text-[0.82rem] leading-relaxed text-fg">
                  Olá! Sou o {site.name.split(" ")[0]} 👋 Tem um projeto em mente?
                  Me chama — respondo rápido.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <a
            href={whatsappLink(whatsappMessages.default)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar no WhatsApp"
            className="group relative flex size-14 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-[0_4px_24px_var(--glow)] transition-transform duration-300 hover:scale-110"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-ping rounded-full bg-accent opacity-20 [animation-duration:2.4s] motion-reduce:animate-none"
            />
            <WhatsAppIcon size={24} className="relative" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
