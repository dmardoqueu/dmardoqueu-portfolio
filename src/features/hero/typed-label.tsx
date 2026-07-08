"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/** Label mono com efeito de digitação; texto completo imediato com reduced motion. */
export function TypedLabel({ text, className }: { text: string; className?: string }) {
  const reducedMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);
  // com reduced motion o texto aparece inteiro, sem estado extra
  const count = reducedMotion ? text.length : typed;
  const done = count >= text.length;

  useEffect(() => {
    if (reducedMotion || done) return;
    const t = setTimeout(() => setTyped((c) => c + 1), 60 + Math.random() * 40);
    return () => clearTimeout(t);
  }, [typed, done, reducedMotion]);

  return (
    <span className={cn("mono-label text-accent", className)} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className={cn("inline-block h-3 w-[7px] translate-y-[1px] bg-accent", done ? "animate-blink" : "")} />
      </span>
    </span>
  );
}
