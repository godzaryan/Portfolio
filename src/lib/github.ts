import {
  DEFAULT_METRICS,
  FALLBACK_ACTIVITY,
  GITHUB_USERNAME,
  type GithubActivityData,
  type GithubEvent,
  type GithubMetrics,
  type GithubRepo,
} from "@/lib/github-shared";

export { GITHUB_USERNAME, DEFAULT_METRICS };
export type { GithubActivityData, GithubEvent, GithubMetrics, GithubRepo };

interface GithubBundleResponse {
  metrics: GithubMetrics;
  languages: string[] | null;
  events: GithubEvent[];
  repos: GithubRepo[];
}

const BUNDLE_CACHE_KEY = `github_bundle_${GITHUB_USERNAME}`;
const FIFTEEN_MIN_MS = 15 * 60 * 1000;

let inflightBundle: Promise<GithubBundleResponse> | null = null;

function readCache(): GithubBundleResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(BUNDLE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { data: GithubBundleResponse; timestamp: number };
    if (Date.now() - parsed.timestamp < FIFTEEN_MIN_MS) {
      return parsed.data;
    }
  } catch {
    // Ignore malformed localStorage cache
  }
  return null;
}

function writeCache(data: GithubBundleResponse): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(BUNDLE_CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchGithubBundle(): Promise<GithubBundleResponse> {
  const cached = readCache();
  if (cached) return cached;

  if (!inflightBundle) {
    inflightBundle = fetch("/api/github")
      .then(async (res) => {
        if (!res.ok) throw new Error("GitHub bundle unavailable");
        const data = (await res.json()) as GithubBundleResponse;
        writeCache(data);
        return data;
      })
      .catch(() => ({
        metrics: DEFAULT_METRICS,
        languages: null,
        events: FALLBACK_ACTIVITY.events,
        repos: FALLBACK_ACTIVITY.repos,
      }))
      .finally(() => {
        inflightBundle = null;
      });
  }

  return inflightBundle;
}

export async function fetchGithubMetrics(): Promise<GithubMetrics> {
  const bundle = await fetchGithubBundle();
  return bundle.metrics;
}

export async function fetchGithubLanguages(): Promise<string[] | null> {
  const bundle = await fetchGithubBundle();
  return bundle.languages;
}

export async function fetchGithubActivity(): Promise<GithubActivityData> {
  const bundle = await fetchGithubBundle();
  return { events: bundle.events, repos: bundle.repos };
}
