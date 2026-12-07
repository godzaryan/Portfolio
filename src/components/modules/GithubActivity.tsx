"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitCommitHorizontal, Star } from "lucide-react";
import { LiquidButton } from "@/components/ui/LiquidButton";
import {
  GITHUB_USERNAME,
  fetchGithubActivity,
  type GithubEvent,
  type GithubRepo,
} from "@/lib/github";

function formatEventLabel(event: GithubEvent): string {
  const repoName = event.repo.name.replace(`${GITHUB_USERNAME}/`, "");
  switch (event.type) {
    case "PushEvent":
      return `Pushed code to ${repoName}`;
    case "CreateEvent":
      return `Created ${event.payload.ref_type ?? "repository"} in ${repoName}`;
    case "WatchEvent":
      return `Starred ${repoName}`;
    case "PullRequestEvent":
      return `Pull request ${event.payload.action ?? "updated"} on ${repoName}`;
    case "IssuesEvent":
      return `Issue ${event.payload.action ?? "updated"} on ${repoName}`;
    default:
      return `Activity on ${repoName}`;
  }
}

function formatTimeAgo(dateStr: string, nowMs: number | null): string {
  if (nowMs === null) return "Recent";
  const diff = Math.max(0, nowMs - new Date(dateStr).getTime());
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

export function GithubActivity() {
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchGithubActivity()
      .then((data) => {
        if (!active) return;
        setEvents(data.events);
        setRepos(data.repos);
        setNowMs(Date.now());
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="glass-surface flex flex-col gap-5 rounded-3xl p-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-mono text-xs text-mint">LIVE GITHUB TELEMETRY</div>
          <h3 className="text-lg font-bold text-bone">Recent Activity &amp; Top Repos</h3>
        </div>
        <LiquidButton
          href={`https://github.com/${GITHUB_USERNAME}`}
          external
          variant="clear"
          size="sm"
          intensity={6}
        >
          <span className="inline-flex items-center gap-1">
            <span>@{GITHUB_USERNAME}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </LiquidButton>
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="h-14 animate-pulse rounded-2xl bg-white/5" />
          <div className="h-14 animate-pulse rounded-2xl bg-white/5" />
          <div className="h-14 animate-pulse rounded-2xl bg-white/5" />
        </div>
      ) : (
        <>
          {repos.length > 0 && (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col justify-between gap-2 rounded-2xl bg-white/[0.04] p-3.5 transition-colors hover:bg-white/[0.08]"
                >
                  <div className="truncate text-sm font-bold text-bone">{repo.name}</div>
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{repo.language ?? "Code"}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-mint">
                      <Star className="h-3 w-3" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}

          <div className="space-y-2 border-t border-white/10 pt-4">
            {events.map((ev) => (
              <a
                key={ev.id}
                href={`https://github.com/${ev.repo.name}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 text-sm transition-colors hover:bg-white/5"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-bone">
                  <GitCommitHorizontal className="h-4 w-4 shrink-0 text-violet" />
                  <span className="truncate">{formatEventLabel(ev)}</span>
                </span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {formatTimeAgo(ev.created_at, nowMs)}
                </span>
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
