import { profile } from "@/lib/content";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/effects/reveal";
import { StackExplorer } from "./stack-explorer";
import type { StackDomain } from "@/types";

export function StackSection() {
  return (
    <section aria-labelledby="stack-titulo" className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:px-12">
      <SectionHeading
        index="03"
        label="Stack"
        title={
          <span id="stack-titulo">
            Ferramentas com <em>critério</em>
          </span>
        }
        description="Não coleciono logos — cada tecnologia aqui foi escolhida, usada em projeto real e tem uma razão para estar no meu arsenal."
      />
      <Reveal>
        <StackExplorer domains={profile.stack as StackDomain[]} />
      </Reveal>
    </section>
  );
}
