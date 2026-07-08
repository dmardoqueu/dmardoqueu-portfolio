import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { Reveal } from "@/components/effects/reveal";
import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-14 sm:py-20 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="mono-label mb-6 text-accent">06 — Contato</p>
            <h2 id="contato-titulo" className="display text-5xl sm:text-6xl lg:text-7xl">
              Vamos construir algo <em>memorável</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              Aberto a oportunidades full stack, projetos freelance e boas conversas técnicas.
              Respondo rápido — escolha o canal.
            </p>
            <ul className="mt-10 space-y-4">
              <li>
                <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <Mail size={15} aria-hidden />
                  <span className="link-underline">{site.email}</span>
                </a>
              </li>
              <li>
                <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <GithubIcon size={15} />
                  <span className="link-underline">github.com/{site.githubUsername}</span>
                </a>
              </li>
              <li>
                <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <LinkedinIcon size={15} />
                  <span className="link-underline">LinkedIn</span>
                </a>
              </li>
              <li>
                <a href={site.links.resume} download className="group flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent">
                  <FileDown size={15} aria-hidden />
                  <span className="link-underline">Baixar currículo (PDF)</span>
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
