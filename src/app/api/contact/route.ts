import { NextResponse } from "next/server";
import { z } from "zod";
import { site } from "@/config/site";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  message: z.string().min(10).max(5000),
  company: z.string().max(0).optional(),
});

/**
 * Recebe o formulário de contato.
 * Com RESEND_API_KEY definida, envia por e-mail via Resend;
 * sem ela, registra no log do servidor (útil em dev).
 */
export async function POST(request: Request) {
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 });
  }

  // honeypot preenchido = bot; responde ok sem fazer nada
  if (data.company) return NextResponse.json({ ok: true });

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Portfólio <onboarding@resend.dev>",
        to: [site.email],
        reply_to: data.email,
        subject: `[Portfólio] Mensagem de ${data.name}`,
        text: `Nome: ${data.name}\nE-mail: ${data.email}\n\n${data.message}`,
      }),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Falha no envio" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  }

  console.log("[contato] RESEND_API_KEY ausente — mensagem recebida:", data);
  return NextResponse.json({ ok: true });
}
