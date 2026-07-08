"use client";

import { useEffect, useRef } from "react";

/**
 * "Phosphor dust" — pontos âmbar de 1–2px em deriva lenta.
 * Um único canvas fixo, opacidade máxima 5%, rAF pausado quando a aba
 * está oculta. Renderizado apenas em desktop sem reduced motion.
 */
export function Dust() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0, height = 0;
    const DENSITY = 1 / 26000;
    let particles: { x: number; y: number; r: number; vx: number; vy: number; a: number; da: number }[] = [];

    const seed = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(90, Math.round(width * height * DENSITY));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() < 0.85 ? 1 : 1.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.04 - Math.random() * 0.1,
        a: Math.random() * 0.05,
        da: (Math.random() - 0.5) * 0.0012,
      }));
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.a += p.da;
        if (p.a > 0.05 || p.a < 0.004) p.da *= -1;
        if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; }
        if (p.x < -4) p.x = width + 4;
        if (p.x > width + 4) p.x = -4;
        ctx.globalAlpha = Math.max(0, p.a);
        ctx.fillStyle = "#e8a33d";
        ctx.fillRect(p.x, p.y, p.r, p.r);
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    seed();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", seed);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", seed);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
    />
  );
}
