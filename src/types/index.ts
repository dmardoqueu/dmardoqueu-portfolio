export type ProjectCategory = "web" | "backend" | "mobile" | "ai" | "arquitetura";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  stack: string[];
  problem: string;
  solution: string;
  architecture: string[];
  challenges: string[];
  learnings: string[];
  github: string | null;
  deploy: string | null;
  /** screenshot real em /public; sem ela, usa a thumbnail generativa */
  image?: string | null;
  /** índice visual usado nas thumbnails generativas */
  accentSeed: number;
  todo?: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface Certificate {
  issuer: string;
  title: string;
}

export interface StackDomain {
  domain: string;
  label: string;
  items: { name: string; note?: string }[];
}

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: number;
  draft?: boolean;
}

export interface GithubRepo {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  homepage: string | null;
  pushedAt: string;
  topics: string[];
}

export interface GithubStats {
  user: {
    name: string;
    bio: string | null;
    avatarUrl: string;
    followers: number;
    publicRepos: number;
    createdAt: string;
  };
  repos: GithubRepo[];
  languages: { name: string; count: number; percent: number }[];
  contributions: { date: string; count: number; level: number }[] | null;
  totalContributions: number | null;
}
