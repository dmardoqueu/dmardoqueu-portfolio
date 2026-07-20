"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useReducedMotion } from "motion/react";
import { FileText, Loader2, Paperclip, Send, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { calcProjectTypes } from "./data";

const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // limite de body na Vercel
const ACCEPTED = ".pdf,.png,.jpg,.jpeg,.webp,.zip";

const schema = z.object({
  name: z.string().min(2, "Como posso te chamar?"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().optional(),
  projectType: z.string().min(1, "Escolha o tipo de projeto"),
  message: z.string().min(20, "Descreva um pouco mais — pelo menos 20 caracteres"),
  company: z.string().max(0).optional(), // honeypot
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm transition-colors placeholder:text-subtle focus:border-accent focus:outline-none";

function formatBytes(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.round(bytes / 1024)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function QuoteFormSection() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const addFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    setFileError(null);
    const next = [...files, ...Array.from(incoming)].slice(0, MAX_FILES);
    const total = next.reduce((s, f) => s + f.size, 0);
    if (total > MAX_TOTAL_BYTES) {
      setFileError("Os anexos somados devem ter no máximo 4 MB.");
      return;
    }
    setFiles(next);
  };

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    try {
      const body = new FormData();
      Object.entries(data).forEach(([k, v]) => v != null && body.append(k, v));
      files.forEach((f) => body.append("attachments", f));
      const res = await fetch("/api/quote", { method: "POST", body });
      if (!res.ok) throw new Error();
      setStatus("sent");
      reset();
      setFiles([]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="orcamento" aria-label="Solicitar orçamento" className="border-t border-line bg-raised/30">
      <div className="mx-auto max-w-[1200px] px-6 py-28 sm:py-36 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading
              index="10"
              label="Contato"
              title={
                <>
                  Conte sobre o seu <em>projeto</em>.
                </>
              }
              description="Quanto mais contexto, melhor a proposta. Anexe briefing, referências ou o que tiver em mãos — respondo em até 24h úteis."
            />
            <ul className="space-y-3 font-mono text-[0.75rem] tracking-wide text-muted">
              <li>· Reunião inicial gratuita e sem compromisso</li>
              <li>· Proposta fechada em até 48h após a reunião</li>
              <li>· Seus dados não são compartilhados com ninguém</li>
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {status === "sent" ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-line bg-bg p-10 text-center">
                <p className="display text-3xl">
                  Recebido. <em className="italic text-accent">Obrigado!</em>
                </p>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Sua solicitação chegou. Retorno em até 24h úteis no e-mail ou
                  telefone que você informou.
                </p>
                <Button variant="ghost" className="mt-8" onClick={() => setStatus("idle")}>
                  Enviar outra solicitação
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="rounded-2xl border border-line bg-bg p-7 sm:p-9"
                noValidate
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="mono-label mb-2 block">
                      Nome *
                    </label>
                    <input
                      id="quote-name"
                      placeholder="Seu nome"
                      autoComplete="name"
                      aria-invalid={!!errors.name}
                      className={inputClass}
                      {...register("name")}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="mono-label mb-2 block">
                      E-mail *
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="voce@empresa.com"
                      autoComplete="email"
                      aria-invalid={!!errors.email}
                      className={inputClass}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">{errors.email.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="mono-label mb-2 block">
                      WhatsApp / Telefone
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      placeholder="(83) 9 0000-0000"
                      autoComplete="tel"
                      className={inputClass}
                      {...register("phone")}
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-type" className="mono-label mb-2 block">
                      Tipo de projeto *
                    </label>
                    <select
                      id="quote-type"
                      aria-invalid={!!errors.projectType}
                      className={inputClass}
                      defaultValue=""
                      {...register("projectType")}
                    >
                      <option value="" disabled>
                        Selecione…
                      </option>
                      {calcProjectTypes.map((t) => (
                        <option key={t.id} value={t.label}>
                          {t.label}
                        </option>
                      ))}
                      <option value="Outro">Outro / não sei ainda</option>
                    </select>
                    {errors.projectType && (
                      <p role="alert" className="mt-1.5 text-xs text-accent">{errors.projectType.message}</p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="quote-message" className="mono-label mb-2 block">
                    Sobre o projeto *
                  </label>
                  <textarea
                    id="quote-message"
                    rows={5}
                    placeholder="O que você precisa, para quando, e qual problema isso resolve?"
                    aria-invalid={!!errors.message}
                    className={`${inputClass} resize-none`}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">{errors.message.message}</p>
                  )}
                </div>

                {/* anexos */}
                <div className="mt-5">
                  <span className="mono-label mb-2 block">Anexos (opcional)</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept={ACCEPTED}
                    className="sr-only"
                    id="quote-files"
                    onChange={(e) => {
                      addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={files.length >= MAX_FILES}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-line-strong px-4 py-4 text-sm text-muted transition-colors hover:border-accent hover:text-accent disabled:opacity-40"
                  >
                    <Paperclip size={15} aria-hidden />
                    {files.length >= MAX_FILES
                      ? "Limite de 3 arquivos atingido"
                      : "Anexar briefing ou referências (PDF, imagem, ZIP · até 4 MB)"}
                  </button>
                  {fileError && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">{fileError}</p>
                  )}
                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {files.map((file, i) => (
                        <li
                          key={`${file.name}-${i}`}
                          className="flex items-center justify-between gap-3 rounded-lg border border-line bg-raised px-3.5 py-2.5 text-sm"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <FileText size={14} aria-hidden className="shrink-0 text-accent" />
                            <span className="truncate">{file.name}</span>
                            <span className="shrink-0 font-mono text-[0.68rem] text-subtle">
                              {formatBytes(file.size)}
                            </span>
                          </span>
                          <button
                            type="button"
                            aria-label={`Remover ${file.name}`}
                            onClick={() => setFiles((f) => f.filter((_, j) => j !== i))}
                            className="shrink-0 text-subtle transition-colors hover:text-accent"
                          >
                            <X size={14} aria-hidden />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* honeypot invisível */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  {...register("company")}
                />

                {status === "error" && (
                  <p role="alert" className="mt-4 text-sm text-accent">
                    Algo falhou no envio. Tente de novo ou me escreva direto:{" "}
                    <a href={`mailto:${site.email}`} className="underline">
                      {site.email}
                    </a>
                  </p>
                )}

                <Button type="submit" className="mt-7 w-full sm:w-auto" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 size={15} className="animate-spin" aria-hidden /> Enviando…
                    </>
                  ) : (
                    <>
                      <Send size={15} aria-hidden /> Solicitar orçamento
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
