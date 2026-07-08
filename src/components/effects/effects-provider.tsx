"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { Loader } from "@/components/effects/loader";

const Cursor = dynamic(() => import("@/components/effects/cursor").then((m) => m.Cursor));
const Dust = dynamic(() => import("@/components/effects/dust").then((m) => m.Dust));

function subscribePointer(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function EffectsProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const pointerFine = useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia("(pointer: fine)").matches,
    () => false,
  );

  const effectsOn = pointerFine && !reducedMotion;

  return (
    <>
      <Loader />
      {effectsOn && <Cursor />}
      {effectsOn && <Dust />}
      {children}
    </>
  );
}
