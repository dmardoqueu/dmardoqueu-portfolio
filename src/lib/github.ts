import { site } from "@/config/site";
import type { GithubRepo, GithubStats } from "@/types";

const REVALIDATE = 3600;
const USER = site.githubUsername;

const headers: HeadersInit = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers, next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface RawRepo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
  homepage: string | null;
  pushed_at: string;
  fork: boolean;
  topics?: string[];
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

/**
 * Contribuições via API pública (github-contributions-api.jogruber.de).
 * Com GITHUB_TOKEN definido, usa a API GraphQL oficial.
 */
async function fetchContributions(): Promise<{
  days: ContributionDay[];
  total: number;
} | null> {
  if (process.env.GITHUB_TOKEN) {
    const query = `query { user(login: "${USER}") { contributionsCollection { contributionCalendar {
      totalContributions weeks { contributionDays { date contributionCount } } } } } }`;
    try {
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: { ...headers, "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
        next: { revalidate: REVALIDATE },
      });
      if (res.ok) {
        const json = await res.json();
        const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
        if (cal) {
          const days: ContributionDay[] = cal.weeks.flatMap(
            (w: { contributionDays: { date: string; contributionCount: number }[] }) =>
              w.contributionDays.map((d) => ({
                date: d.date,
                count: d.contributionCount,
                level: d.contributionCount === 0 ? 0 : d.contributionCount < 3 ? 1 : d.contributionCount < 6 ? 2 : d.contributionCount < 10 ? 3 : 4,
              })),
          );
          return { days, total: cal.totalContributions };
        }
      }
    } catch {
      /* cai no fallback */
    }
  }
  const fallback = await fetchJson<{
    total: Record<string, number>;
    contributions: { date: string; count: number; level: number }[];
  }>(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`);
  if (!fallback) return null;
  return {
    days: fallback.contributions,
    total: Object.values(fallback.total).reduce((a, b) => a + b, 0),
  };
}

export async function getGithubStats(): Promise<GithubStats | null> {
  const [user, rawRepos, contributions] = await Promise.all([
    fetchJson<{
      name: string;
      bio: string | null;
      avatar_url: string;
      followers: number;
      public_repos: number;
      created_at: string;
    }>(`https://api.github.com/users/${USER}`),
    fetchJson<RawRepo[]>(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`),
    fetchContributions(),
  ]);

  if (!user || !rawRepos) return null;

  const repos: GithubRepo[] = rawRepos
    .filter((r) => !r.fork)
    .map((r) => ({
      name: r.name,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      url: r.html_url,
      homepage: r.homepage,
      pushedAt: r.pushed_at,
      topics: r.topics ?? [],
    }));

  const langCount = new Map<string, number>();
  for (const r of repos) {
    if (r.language) langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);
  }
  const totalWithLang = [...langCount.values()].reduce((a, b) => a + b, 0);
  const languages = [...langCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / totalWithLang) * 100),
    }));

  return {
    user: {
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      followers: user.followers,
      publicRepos: user.public_repos,
      createdAt: user.created_at,
    },
    repos,
    languages,
    contributions: contributions?.days ?? null,
    totalContributions: contributions?.total ?? null,
  };
}
