import { profile } from "@/lib/content";
import { Hero } from "@/features/hero/hero";
import { FeaturedProjects } from "@/features/projects/featured-projects";
import { About } from "@/features/about/about";
import { StackSection } from "@/features/stack/stack-section";
import { GithubSection } from "@/features/github/github-section";
import { NowSection } from "@/features/now/now-section";
import { ContactSection } from "@/features/contact/contact-section";

export const revalidate = 3600;

const ticker = [
  "TypeScript",
  "React",
  "Next.js",
  "Vue.js",
  "Node.js",
  "AdonisJS",
  "NestJS",
  "React Native",
  "Flutter",
  "MySQL",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Tailwind",
  "Prisma",
];

export default function HomePage() {
  return (
    <>
      <Hero
        line1={profile.heroLine1}
        emphasis={profile.heroEmphasis}
        line2={profile.heroLine2}
        sub={profile.heroSub}
        availability={profile.availability}
        ticker={ticker}
      />
      <FeaturedProjects />
      <About />
      <StackSection />
      <GithubSection />
      <NowSection />
      <ContactSection />
    </>
  );
}
