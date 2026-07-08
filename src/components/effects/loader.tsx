"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/**
 * Cortina de abertura: o nome "acende" como fósforo e a cortina sobe.
 * Roda apenas na primeira visita da sessão; nunca com reduced motion.
 */
export function Loader() {
  const reducedMotion = useReducedMotion();
  const [show, setShow] = useState<boolean | null>(null);

  useEffect(() => {
    // decisão depende de sessionStorage: só existe pós-hidratação
    if (reducedMotion || sessionStorage.getItem("afterglow:seen")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(false);
      return;
    }
    sessionStorage.setItem("afterglow:seen", "1");
    setShow(true);
    const t = setTimeout(() => setShow(false), 1500);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-bg"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.p
              className="display text-4xl sm:text-5xl"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              Diôgo <em>Mardoqueu</em>
            </motion.p>
            <motion.div
              className="h-px w-40 origin-left bg-accent"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
