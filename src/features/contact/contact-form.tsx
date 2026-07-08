"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Como posso te chamar?"),
  email: z.string().email("E-mail inválido"),
  message: z.string().min(10, "Conte um pouco mais — pelo menos 10 caracteres"),
  // honeypot anti-spam: humanos não preenchem
  company: z.string().max(0).optional(),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm transition-colors placeholder:text-subtle focus:border-accent focus:outline-none";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border border-line bg-raised p-10 text-center">
        <p className="display text-3xl">
          Mensagem <em className="italic text-accent">enviada</em>
        </p>
        <p className="mt-3 text-sm text-muted">Obrigado! Retorno em breve.</p>
        <Button variant="ghost" className="mt-8" onClick={() => setStatus("idle")}>
          Enviar outra
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-line bg-raised p-7 sm:p-9"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mono-label mb-2 block">
            Nome
          </label>
          <input
            id="contact-name"
            placeholder="Seu nome"
            autoComplete="name"
            aria-invalid={!!errors.name}
            className={inputClass}
            {...register("name")}
          />
          {errors.name && <p role="alert" className="mt-1.5 text-xs text-accent">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="contact-email" className="mono-label mb-2 block">
            E-mail
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="voce@empresa.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            className={inputClass}
            {...register("email")}
          />
          {errors.email && <p role="alert" className="mt-1.5 text-xs text-accent">{errors.email.message}</p>}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="mono-label mb-2 block">
          Mensagem
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Projeto, vaga ou ideia — me conte."
          aria-invalid={!!errors.message}
          className={`${inputClass} resize-none`}
          {...register("message")}
        />
        {errors.message && <p role="alert" className="mt-1.5 text-xs text-accent">{errors.message.message}</p>}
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
          Algo falhou no envio. Tente de novo ou me escreva direto por e-mail.
        </p>
      )}
      <Button type="submit" className="mt-7 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Loader2 size={15} className="animate-spin" aria-hidden /> Enviando…
          </>
        ) : (
          <>
            <Send size={15} aria-hidden /> Enviar mensagem
          </>
        )}
      </Button>
    </form>
  );
}
