"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-cursor='expand']";

/**
 * Cursor customizado (somente pointer fine + motion ok):
 * ponto âmbar com anel que expande sobre elementos interativos.
 * Implementado fora do React render loop por performance.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add("custom-cursor-active");
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    let x = -100, y = -100, rx = -100, ry = -100;
    let hovering = false;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      hovering = !!(e.target as Element | null)?.closest?.(INTERACTIVE);
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      const scale = hovering ? 1.9 : 1;
      ring.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0) scale(${scale})`;
      ring.style.opacity = hovering ? "0.9" : "0.45";
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] hidden md:block">
      <div ref={dotRef} className="absolute size-1.5 rounded-full bg-accent" />
      <div
        ref={ringRef}
        className="absolute size-8 rounded-full border border-accent/60 transition-opacity duration-200"
      />
    </div>
  );
}
