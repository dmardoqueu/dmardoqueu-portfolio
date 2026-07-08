import { site } from "@/config/site";

/** Deep link de WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  default: `Olá, Diôgo! Vi sua página de serviços e quero conversar sobre um projeto.`,
  quote: `Olá, Diôgo! Quero solicitar um orçamento para um projeto.`,
  meeting: `Olá, Diôgo! Gostaria de agendar uma reunião para falar sobre um projeto.`,
} as const;
