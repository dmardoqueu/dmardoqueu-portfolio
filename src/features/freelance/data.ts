import type { LucideIcon } from "lucide-react";
import {
  Layout,
  AppWindow,
  Server,
  BarChart3,
  Smartphone,
  ShoppingCart,
  Plug,
  Zap,
  Compass,
  Wrench,
  Code2,
  Layers,
  Gauge,
  Search,
  MonitorSmartphone,
  PenTool,
  MessagesSquare,
  FileText,
  ShieldCheck,
} from "lucide-react";

/* ============================================================
   Conteúdo da página /servicos — captação de clientes freelance.
   Copy orientada a conversão; tudo editável aqui, sem tocar UI.
   ============================================================ */

export interface Service {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  stack: string[];
}

export const services: Service[] = [
  {
    slug: "landing-pages",
    title: "Landing Pages",
    description:
      "Páginas de alta conversão com copy, design e performance pensados para transformar visitante em cliente — como a que você está lendo agora.",
    icon: Layout,
    stack: ["Next.js", "Tailwind", "Motion", "SEO"],
  },
  {
    slug: "sistemas-web",
    title: "Sistemas Web",
    description:
      "Aplicações completas sob medida: da tela de login ao relatório final. Substitua planilhas e processos manuais por software que trabalha por você.",
    icon: AppWindow,
    stack: ["React", "Next.js", "Node.js", "PostgreSQL"],
  },
  {
    slug: "apis",
    title: "APIs & Back-end",
    description:
      "APIs REST documentadas, seguras e prontas para escalar — a fundação que sustenta seu produto em produção, com testes e monitoramento.",
    icon: Server,
    stack: ["Node.js", "NestJS", "Fastify", "Prisma"],
  },
  {
    slug: "dashboards",
    title: "Dashboards",
    description:
      "Painéis com métricas em tempo real, gráficos interativos e filtros avançados. Seus dados deixam de ser números soltos e viram decisão.",
    icon: BarChart3,
    stack: ["React", "Recharts", "React Query", "TypeScript"],
  },
  {
    slug: "aplicativos",
    title: "Aplicativos",
    description:
      "Apps mobile multiplataforma para iOS e Android com uma única base de código — do protótipo à publicação nas lojas.",
    icon: Smartphone,
    stack: ["React Native", "Expo", "Flutter"],
  },
  {
    slug: "ecommerce",
    title: "E-commerce",
    description:
      "Lojas virtuais rápidas com catálogo, carrinho, pagamento online e gestão de pedidos — projetadas para vender, não só para existir.",
    icon: ShoppingCart,
    stack: ["Next.js", "Stripe", "Supabase"],
  },
  {
    slug: "integracoes",
    title: "Integrações",
    description:
      "Seus sistemas conversando entre si: pagamentos, WhatsApp, CRMs, ERPs, assinatura eletrônica — experiência real integrando Memed e Autentique em HealthTech.",
    icon: Plug,
    stack: ["REST", "Webhooks", "OAuth", "AWS S3"],
  },
  {
    slug: "automacoes",
    title: "Automações",
    description:
      "Elimine trabalho repetitivo: geração de documentos, notificações, rotinas agendadas e fluxos que rodam sozinhos enquanto você foca no negócio.",
    icon: Zap,
    stack: ["Node.js", "Cron", "Filas", "APIs"],
  },
  {
    slug: "consultoria",
    title: "Consultoria",
    description:
      "Revisão de arquitetura, código e performance do seu projeto atual — um diagnóstico honesto com plano de ação priorizado.",
    icon: Compass,
    stack: ["Arquitetura", "Code Review", "Performance"],
  },
  {
    slug: "manutencao",
    title: "Manutenção",
    description:
      "Evolução contínua do seu produto: correções, melhorias, atualizações de segurança e novas funcionalidades com SLA combinado.",
    icon: Wrench,
    stack: ["Suporte", "Evolução", "Monitoramento"],
  },
];

export interface Problem {
  pain: string;
  detail: string;
  fix: string;
}

export const problems: Problem[] = [
  {
    pain: "“Dependo do Instagram para vender”",
    detail:
      "Sem um endereço próprio na internet, cada cliente novo exige uma conversa do zero — e muitos desistem antes dela começar.",
    fix: "Uma landing page que apresenta, convence e entrega o cliente pronto no seu WhatsApp.",
  },
  {
    pain: "“Minha operação vive em planilhas”",
    detail:
      "Agenda em papel, controle em Excel, pedidos por mensagem: funciona até o dia em que para de funcionar — e alguém esquece um cliente.",
    fix: "Um sistema sob medida que organiza a operação e elimina o retrabalho — como o agendamento que construí para uma barbearia real.",
  },
  {
    pain: "“Meu site é lento e não aparece no Google”",
    detail:
      "Cada segundo de carregamento derruba a conversão, e um site invisível para buscadores é dinheiro deixado na mesa.",
    fix: "Performance de verdade (Core Web Vitals no verde) e SEO técnico completo, medidos e comprovados.",
  },
  {
    pain: "“Contratei uma agência e sumiu todo mundo”",
    detail:
      "Intermediários encarecem o projeto e diluem a responsabilidade. Quando algo quebra, ninguém sabe de quem é o código.",
    fix: "Você fala direto com quem projeta e desenvolve — comunicação clara, prazos combinados e código documentado que é seu.",
  },
  {
    pain: "“Meus sistemas não conversam entre si”",
    detail:
      "Dados digitados duas vezes, estoque desatualizado, financeiro descolado da venda: cada sistema isolado é uma fonte de erro.",
    fix: "Integrações e automações que fazem a informação fluir sozinha — já fiz isso com prescrição digital e assinatura eletrônica em saúde.",
  },
  {
    pain: "“Lançaram meu produto e ninguém dá suporte”",
    detail:
      "Software sem manutenção envelhece rápido: dependências quebram, bugs se acumulam e cada mudança vira uma aventura.",
    fix: "Planos de manutenção com evolução contínua — seu produto acompanha o seu negócio, não o contrário.",
  },
];

export interface ProcessStep {
  title: string;
  description: string;
  meta: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Reunião",
    description:
      "Uma conversa sem compromisso para entender seu negócio, seu problema e o que sucesso significa para você. Sem tecniquês.",
    meta: "30–60 min · gratuita",
  },
  {
    title: "Requisitos",
    description:
      "Transformo a conversa em um documento claro: o que será construído, o que fica de fora e os critérios de aceite de cada entrega.",
    meta: "escopo por escrito",
  },
  {
    title: "Planejamento",
    description:
      "Arquitetura, stack, cronograma e proposta de investimento fechada. Você sabe exatamente o que recebe, quando e por quanto.",
    meta: "proposta + cronograma",
  },
  {
    title: "Desenvolvimento",
    description:
      "Entregas semanais em ambiente de homologação: você acompanha o produto crescendo e ajusta o rumo cedo, não no final.",
    meta: "atualizações semanais",
  },
  {
    title: "Testes",
    description:
      "Testes automatizados, revisão de acessibilidade, performance e segurança. Homologação junto com você antes de qualquer lançamento.",
    meta: "qualidade verificada",
  },
  {
    title: "Entrega",
    description:
      "Deploy em produção, domínio configurado, documentação e treinamento. O código é 100% seu, com repositório transferido.",
    meta: "código + documentação",
  },
  {
    title: "Suporte",
    description:
      "Garantia de correções após a entrega e planos de manutenção contínua para o produto evoluir com o seu negócio.",
    meta: "garantia + evolução",
  },
];

export interface Differential {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const differentials: Differential[] = [
  {
    title: "Clean Code",
    description: "Código legível e testado que outro dev entende — seu projeto nunca fica refém de mim.",
    icon: Code2,
  },
  {
    title: "Arquitetura escalável",
    description: "Estruturas que crescem com o negócio, aplicadas em EHR que médicos usam todos os dias.",
    icon: Layers,
  },
  {
    title: "Performance",
    description: "Core Web Vitals no verde e Lighthouse 95+ como critério de entrega, não promessa.",
    icon: Gauge,
  },
  {
    title: "SEO técnico",
    description: "Metadata, dados estruturados, sitemap e semântica — seu site nasce visível para o Google.",
    icon: Search,
  },
  {
    title: "Responsividade",
    description: "Mobile first de verdade: cada tela desenhada para o dispositivo onde seu cliente está.",
    icon: MonitorSmartphone,
  },
  {
    title: "UX/UI",
    description: "4 anos de design antes do código — a interface começa pela experiência, não pelo framework.",
    icon: PenTool,
  },
  {
    title: "Comunicação",
    description: "Atualizações semanais, linguagem clara e resposta em até 24h úteis. Você nunca fica no escuro.",
    icon: MessagesSquare,
  },
  {
    title: "Documentação",
    description: "Decisões, APIs e manuais por escrito — o conhecimento do projeto fica com você.",
    icon: FileText,
  },
  {
    title: "Boas práticas",
    description: "Git, code review, testes automatizados e acessibilidade como rotina, não exceção.",
    icon: ShieldCheck,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: "Quanto custa um projeto?",
    answer:
      "Depende do escopo — uma landing page e um sistema completo são investimentos muito diferentes. Use a calculadora desta página para ter uma faixa inicial e, depois de uma reunião gratuita, você recebe uma proposta fechada, por escrito, sem surpresas no meio do caminho.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "Normalmente 40% para iniciar e o restante distribuído por entregas combinadas em contrato. Aceito Pix, transferência e boleto, com nota emitida. Projetos de manutenção funcionam por assinatura mensal.",
  },
  {
    question: "O código é meu?",
    answer:
      "Sim, integralmente. Ao final do projeto o repositório é transferido para você com documentação. Sem dependência, sem aluguel de código, sem letras miúdas.",
  },
  {
    question: "E se eu precisar de alterações durante o projeto?",
    answer:
      "Ajustes dentro do escopo combinado fazem parte do processo — as entregas semanais existem justamente para corrigir o rumo cedo. Mudanças de escopo são orçadas à parte, sempre combinadas antes de qualquer trabalho.",
  },
  {
    question: "Existe contrato?",
    answer:
      "Sempre. Escopo, prazos, valores, propriedade intelectual e garantia ficam registrados por escrito antes do projeto começar. Proteção para os dois lados.",
  },
  {
    question: "Quanto tempo leva?",
    answer:
      "Uma landing page fica pronta em 2 a 3 semanas; sistemas completos variam de 6 a 12 semanas conforme o escopo. O cronograma detalhado, com entregas semanais, faz parte da proposta.",
  },
  {
    question: "O site vai funcionar no celular?",
    answer:
      "Perfeitamente — e não como versão adaptada: desenvolvo mobile first, porque é onde a maioria dos seus clientes está. Testo em dispositivos reais antes de qualquer entrega.",
  },
  {
    question: "E depois da entrega, tem suporte?",
    answer:
      "Todo projeto inclui garantia de correções (30 dias). Depois disso, você pode seguir com um plano de manutenção mensal — correções, melhorias e evolução contínua — ou acionar sob demanda.",
  },
];

/* ---------- Calculadora de orçamento ---------- */

export interface CalcOption {
  id: string;
  label: string;
  hint?: string;
  min: number;
  max: number;
}

export const calcProjectTypes: CalcOption[] = [
  { id: "landing", label: "Landing Page", hint: "página única de conversão", min: 1750, max: 3750 },
  { id: "site", label: "Site institucional", hint: "múltiplas páginas", min: 2750, max: 6250 },
  { id: "sistema", label: "Sistema Web", hint: "aplicação completa", min: 7250, max: 17250 },
  { id: "ecommerce", label: "E-commerce", hint: "loja com pagamento", min: 6250, max: 15250 },
  { id: "app", label: "Aplicativo Mobile", hint: "iOS + Android", min: 11250, max: 24250 },
  { id: "api", label: "API / Back-end", hint: "serviço e integrações", min: 4250, max: 11250 },
];

export const calcFeatures: CalcOption[] = [
  { id: "auth", label: "Autenticação de usuários", min: 800, max: 1800 },
  { id: "admin", label: "Painel administrativo", min: 2000, max: 4500 },
  { id: "payments", label: "Pagamentos online", min: 1500, max: 3500 },
  { id: "integrations", label: "Integrações externas", hint: "APIs, CRM, WhatsApp…", min: 1000, max: 3000 },
  { id: "reports", label: "Relatórios e gráficos", min: 1200, max: 2500 },
  { id: "notifications", label: "Notificações", hint: "e-mail, push", min: 800, max: 1800 },
  { id: "upload", label: "Upload de arquivos", min: 600, max: 1400 },
  { id: "seo", label: "SEO avançado", hint: "dados estruturados, OG", min: 600, max: 1500 },
];

export const calcMaintenance: CalcOption = {
  id: "maintenance",
  label: "Manutenção mensal",
  hint: "correções + evolução contínua",
  min: 300,
  max: 800,
};

export const calcDeadlines = [
  { id: "normal", label: "Prazo confortável", hint: "cronograma padrão", multiplier: 1 },
  { id: "urgent", label: "Prazo apertado", hint: "prioridade máxima", multiplier: 1.3 },
] as const;

/* ---------- Jornada pós-contratação ---------- */

export interface JourneyPhase {
  phase: string;
  period: string;
  items: string[];
}

export const journey: JourneyPhase[] = [
  {
    phase: "Descoberta",
    period: "Semana 1",
    items: ["Reunião de kickoff", "Levantamento de requisitos", "Escopo assinado"],
  },
  {
    phase: "Fundação",
    period: "Semanas 2–3",
    items: ["Design das telas-chave", "Arquitetura e setup do projeto", "Primeira entrega navegável"],
  },
  {
    phase: "Construção",
    period: "Semanas 3–6",
    items: ["Desenvolvimento em ciclos semanais", "Homologação contínua com você", "Ajustes de rota a cada entrega"],
  },
  {
    phase: "Lapidação",
    period: "Semanas 6–7",
    items: ["Testes automatizados e manuais", "Performance, SEO e acessibilidade", "Homologação final"],
  },
  {
    phase: "Lançamento",
    period: "Semana 8",
    items: ["Deploy em produção", "Documentação e treinamento", "Transferência do código"],
  },
  {
    phase: "Evolução",
    period: "Contínuo",
    items: ["30 dias de garantia inclusos", "Plano de manutenção opcional", "Novas funcionalidades sob demanda"],
  },
];

/* ---------- Depoimentos (carrossel pronto para avaliações futuras) ---------- */

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

/**
 * Preencher conforme as avaliações reais chegarem — o carrossel na página
 * é ativado automaticamente quando este array tiver itens.
 */
export const testimonials: Testimonial[] = [];

/* ---------- Indicadores de confiança do hero ---------- */

export const trustStats = [
  { value: 6, suffix: "+", label: "anos entre design e código" },
  { value: 2, suffix: "", label: "anos em HealthTech / EHR" },
  { value: 8, suffix: "+", label: "projetos no portfólio" },
  { value: 24, suffix: "h", label: "tempo máximo de resposta" },
] as const;
