import { NextResponse } from "next/server";
import {
  DEFAULT_METRICS,
  FALLBACK_ACTIVITY,
  GITHUB_USERNAME,
  type GithubEvent,
  type GithubMetrics,
  type GithubRepo,
} from "@/lib/github-shared";

export const revalidate = 3600;

interface GithubBundle {
  metrics: GithubMetrics;
  languages: string[] | null;
  events: GithubEvent[];
  repos: GithubRepo[];
}

export async function GET() {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "devil-os-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const currentYear = new Date().getFullYear();

  const [userRes, commitsRes, reposRes, eventsRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers, next: { revalidate: 3600 } }).catch(() => null),
    fetch(
      `https://api.github.com/search/commits?q=author:${GITHUB_USERNAME}+committer-date:>${currentYear}-01-01`,
      { headers, next: { revalidate: 3600 } }
    ).catch(() => null),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, {
      headers,
      next: { revalidate: 3600 },
    }).catch(() => null),
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/events/public`, {
      headers,
      next: { revalidate: 300 },
    }).catch(() => null),
  ]);

  let projects = DEFAULT_METRICS.projects;
  let commits = DEFAULT_METRICS.commits;

  if (userRes?.ok) {
    const userData = (await userRes.json()) as { public_repos?: number };
    if (typeof userData.public_repos === "number") {
      projects = userData.public_repos.toString();
    }
  }

  if (commitsRes?.ok) {
    const commitsData = (await commitsRes.json()) as { total_count?: number };
    if (typeof commitsData.total_count === "number") {
      commits = commitsData.total_count.toString();
    }
  }

  let languages: string[] | null = null;
  let repos: GithubRepo[] = FALLBACK_ACTIVITY.repos;

  if (reposRes?.ok) {
    const allRepos = (await reposRes.json()) as GithubRepo[];
    const langCounts: Record<string, number> = {};
    for (const repo of allRepos) {
      if (repo.language && !repo.fork) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
      }
    }
    const sortedLangs = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([lang]) => lang);
    if (sortedLangs.length > 0) languages = sortedLangs;

    const topRepos = allRepos
      .filter((r) => !r.fork)
      .sort((a, b) => {
        if (b.stargazers_count !== a.stargazers_count) {
          return b.stargazers_count - a.stargazers_count;
        }
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      })
      .slice(0, 3);
    if (topRepos.length > 0) repos = topRepos;
  }

  let events: GithubEvent[] = FALLBACK_ACTIVITY.events;
  if (eventsRes?.ok) {
    const eventsData = (await eventsRes.json()) as GithubEvent[];
    if (Array.isArray(eventsData) && eventsData.length > 0) {
      events = eventsData.slice(0, 4);
    }
  }

  const payload: GithubBundle = {
    metrics: { projects, commits },
    languages,
    events,
    repos,
  };

  return NextResponse.json(payload, {
    headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" },
  });
}
