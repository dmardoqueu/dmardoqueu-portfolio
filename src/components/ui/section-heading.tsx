import { Reveal } from "@/components/effects/reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
}

/**
 * Cabeçalho editorial padrão das seções: hairline com índice mono
 * numerado + título display.
 */
export function SectionHeading({ index, label, title, description }: SectionHeadingProps) {
  return (
    <Reveal className="mb-14 sm:mb-20">
      <div className="flex items-baseline gap-4 border-t border-line pt-5">
        <span className="mono-label text-accent">{index}</span>
        <span className="mono-label">{label}</span>
      </div>
      <h2 className="display mt-8 text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
      {description && (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  );
}
