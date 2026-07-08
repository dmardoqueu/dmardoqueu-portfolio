import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="mono-label text-accent">ERRO 404 — SINAL PERDIDO</p>
      <h1 className="display mt-6 text-6xl sm:text-8xl">
        Página <em>apagada</em>
      </h1>
      <p className="mt-6 max-w-md leading-relaxed text-muted">
        Como o brilho de um monitor antigo, o que você procura já não está mais aqui.
        Mas o resto do site continua aceso.
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/">Voltar ao início</ButtonLink>
        <ButtonLink href="/projects" variant="ghost">
          Ver projetos
        </ButtonLink>
      </div>
      <p className="mt-14 font-mono text-[0.7rem] tracking-wider text-subtle">
        DICA: <kbd className="rounded border border-line px-1.5 py-0.5">CTRL</kbd> +{" "}
        <kbd className="rounded border border-line px-1.5 py-0.5">K</kbd> ABRE A BUSCA GLOBAL —{" "}
        <Link href="/#contato" className="text-accent underline underline-offset-4">
          ou me avise que algo quebrou
        </Link>
      </p>
    </div>
  );
}
