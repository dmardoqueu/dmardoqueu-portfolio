"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** deslocamento vertical do reveal em px */
  y?: number;
  as?: "div" | "section" | "li" | "span";
}

/** Scroll reveal padrão do site: fade + rise, uma vez, com quintic-out. */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: RevealProps) {
  const reducedMotion = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      className={cn(className)}
      initial={{ opacity: 0, y: reducedMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={
        reducedMotion
          ? { duration: 0.2 }
          : { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </Tag>
  );
}
