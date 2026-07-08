import Image from "next/image";
import type { Project } from "@/types";

/**
 * Thumbnail do projeto: usa o screenshot real (`project.image`, servido
 * de /public) quando existir; caso contrário, gera uma composição
 * geométrica determinística (a partir de accentSeed) no estilo
 * blueprint/fósforo — zero peso de rede, sempre nítida.
 */
export function ProjectThumb({ project, className }: { project: Project; className?: string }) {
  const seed = project.accentSeed;
  const index = String(seed).padStart(2, "0");

  if (project.image) {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-line bg-raised ${className ?? ""}`}
      >
        <Image
          src={project.image}
          alt={`Screenshot de ${project.title}`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/5" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-line bg-raised ${className ?? ""}`}
    >
      <svg viewBox="0 0 640 400" className="h-full w-full" role="presentation">
        <defs>
          <pattern id={`lattice-${seed}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--fg)" opacity="0.06" />
          </pattern>
        </defs>
        <rect width="640" height="400" fill={`url(#lattice-${seed})`} />
        <Figure seed={seed} />
        <text
          x="40"
          y="360"
          fontFamily="var(--font-geist-mono)"
          fontSize="13"
          letterSpacing="3"
          fill="var(--fg-subtle)"
        >
          {project.stack.slice(0, 3).join(" · ").toUpperCase()}
        </text>
        <text
          x="600"
          y="72"
          textAnchor="end"
          fontFamily="var(--font-instrument-serif)"
          fontStyle="italic"
          fontSize="52"
          fill="var(--accent)"
          opacity="0.9"
        >
          {index}
        </text>
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_110%,var(--glow),transparent_60%)] opacity-40" />
    </div>
  );
}

/** Composições geométricas por seed — 4 famílias, variação por rotação/escala. */
function Figure({ seed }: { seed: number }) {
  const family = seed % 4;
  const stroke = "var(--accent)";

  if (family === 0) {
    // Ondas bezier — fluxo
    return (
      <g fill="none" stroke={stroke} strokeWidth="1.2" opacity="0.55">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M -20 ${150 + i * 28} C 160 ${90 + i * 30 + seed * 8}, 420 ${230 + i * 22 - seed * 6}, 660 ${140 + i * 26}`}
            opacity={1 - i * 0.16}
          />
        ))}
      </g>
    );
  }
  if (family === 1) {
    // Arcos concêntricos — órbita
    const cx = 200 + (seed % 3) * 60;
    return (
      <g fill="none" stroke={stroke} strokeWidth="1.2" opacity="0.55">
        {[60, 105, 150, 195, 240].map((r, i) => (
          <circle key={r} cx={cx} cy="200" r={r} opacity={1 - i * 0.17} strokeDasharray={i % 2 ? "3 7" : undefined} />
        ))}
        <circle cx={cx} cy="200" r="4" fill={stroke} stroke="none" />
      </g>
    );
  }
  if (family === 2) {
    // Malha isométrica — estrutura
    return (
      <g stroke={stroke} strokeWidth="1" opacity="0.45">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`a${i}`} x1={i * 90 - 120} y1="420" x2={i * 90 + 120} y2="-20" />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <line key={`b${i}`} x1="-20" y1={i * 90 + 20} x2="660" y2={i * 90 - 40} opacity="0.5" />
        ))}
      </g>
    );
  }
  // Retângulos em espiral — profundidade
  return (
    <g fill="none" stroke={stroke} strokeWidth="1.2" opacity="0.5">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const inset = i * 34;
        return (
          <rect
            key={i}
            x={90 + inset}
            y={60 + inset * 0.72}
            width={460 - inset * 2}
            height={280 - inset * 1.44}
            rx={10}
            opacity={1 - i * 0.15}
            transform={`rotate(${(seed % 2 ? -1 : 1) * i * 1.4} 320 200)`}
          />
        );
      })}
    </g>
  );
}
