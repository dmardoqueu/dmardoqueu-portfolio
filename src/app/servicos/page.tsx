import type { Metadata } from "next";
import { site } from "@/config/site";
import { getProjects, profile } from "@/lib/content";
import type { StackDomain } from "@/types";
import { FreelanceHero } from "@/features/freelance/freelance-hero";
import { ProblemsSection } from "@/features/freelance/problems-section";
import { ServicesSection } from "@/features/freelance/services-section";
import { ProcessSection } from "@/features/freelance/process-section";
import { ShowcaseSection } from "@/features/freelance/showcase-section";
import { FreelanceStackSection } from "@/features/freelance/stack-section";
import { DifferentialsSection } from "@/features/freelance/differentials-section";
import { TestimonialsSection } from "@/features/freelance/testimonials-section";
import { JourneySection } from "@/features/freelance/journey-section";
import { CalculatorSection } from "@/features/freelance/calculator-section";
import { FaqSection } from "@/features/freelance/faq-section";
import { FinalCta } from "@/features/freelance/final-cta";
import { QuoteFormSection } from "@/features/freelance/quote-form-section";
import { WhatsAppFab } from "@/features/freelance/whatsapp-fab";
import { faq, services } from "@/features/freelance/data";

const title = "Serviços — Desenvolvimento Web & Mobile Freelancer";
const description =
  "Landing pages, sistemas web, APIs, dashboards e aplicativos sob medida. Desenvolvedor full stack freelancer em João Pessoa — PB, atendendo todo o Brasil. Orçamento em até 48h.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/servicos" },
  keywords: [
    "desenvolvedor freelancer",
    "criação de sites",
    "desenvolvimento de sistemas",
    "landing page profissional",
    "aplicativo sob medida",
    "desenvolvedor João Pessoa",
    ...site.keywords,
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: `${site.url}/servicos`,
    siteName: site.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: `${site.name} — Desenvolvimento Web & Mobile`,
  description,
  url: `${site.url}/servicos`,
  email: `mailto:${site.email}`,
  founder: { "@type": "Person", name: site.fullName, url: site.url },
  address: {
    "@type": "PostalAddress",
    addressLocality: "João Pessoa",
    addressRegion: "PB",
    addressCountry: "BR",
  },
  areaServed: { "@type": "Country", name: "Brasil" },
  priceRange: "$$",
  sameAs: [site.links.github, site.links.linkedin],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de desenvolvimento",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function ServicosPage() {
  const projects = getProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <FreelanceHero />
      <ProblemsSection />
      <ServicesSection />
      <ProcessSection />
      <ShowcaseSection projects={projects} />
      <FreelanceStackSection domains={profile.stack as StackDomain[]} />
      <DifferentialsSection />
      <TestimonialsSection />
      <JourneySection />
      <CalculatorSection />
      <FaqSection />
      <FinalCta />
      <QuoteFormSection />
      <WhatsAppFab />
    </>
  );
}
