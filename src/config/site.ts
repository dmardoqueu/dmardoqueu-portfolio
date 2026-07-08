export const site = {
  name: "Diôgo Mardoqueu",
  fullName: "Diôgo Mardoqueu Bezerra de Melo",
  role: "Full Stack Developer",
  // TODO: trocar pelo domínio final quando publicar
  url: "https://dmardoqueu.dev",
  email: "diogovasco11@gmail.com",
  // TODO: colocar o número real com DDI+DDD (só dígitos) antes de publicar
  whatsapp: "5583900000000",
  location: "João Pessoa — PB, Brasil",
  description:
    "Full Stack Developer especializado em React, Next.js, Vue.js e Node.js. Experiência em HealthTech, prontuários eletrônicos (EHR) e produtos digitais de ponta a ponta.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Next.js",
    "Vue.js",
    "Node.js",
    "TypeScript",
    "Desenvolvedor",
    "João Pessoa",
    "Diôgo Mardoqueu",
  ],
  links: {
    github: "https://github.com/dmardoqueu",
    // TODO: confirmar o slug do LinkedIn
    linkedin: "https://www.linkedin.com/in/dmardoqueu",
    resume: "/cv-diogo-mardoqueu.pdf",
  },
  githubUsername: "dmardoqueu",
} as const;

export type Site = typeof site;
