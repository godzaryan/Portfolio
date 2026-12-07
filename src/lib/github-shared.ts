export const GITHUB_USERNAME = "godzaryan";

export interface GithubMetrics {
  projects: string;
  commits: string;
}

export interface GithubEventPayload {
  ref_type?: string;
  action?: string;
  commits?: Array<{ message: string }>;
}

export interface GithubEvent {
  id: string;
  type: string;
  repo: {
    name: string;
  };
  payload: GithubEventPayload;
  created_at: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  fork: boolean;
  language: string | null;
  pushed_at: string;
}

export interface GithubActivityData {
  events: GithubEvent[];
  repos: GithubRepo[];
}

export const DEFAULT_METRICS: GithubMetrics = {
  projects: "15+",
  commits: "1.2K+",
};

export const FALLBACK_ACTIVITY: GithubActivityData = {
  events: [
    {
      id: "1",
      type: "PushEvent",
      repo: { name: `${GITHUB_USERNAME}/IGI.NET` },
      payload: { commits: [{ message: "feat: implemented memory parsing engine" }] },
      created_at: "2026-06-18T12:00:00Z",
    },
    {
      id: "2",
      type: "PushEvent",
      repo: { name: `${GITHUB_USERNAME}/IGOTYOU` },
      payload: { commits: [{ message: "feat: integrated Gemini 2.0 voice commands" }] },
      created_at: "2026-06-18T11:00:00Z",
    },
    {
      id: "3",
      type: "PushEvent",
      repo: { name: `${GITHUB_USERNAME}/igi2-mef-viewer` },
      payload: { commits: [{ message: "fix: optimized OpenGL rendering pipeline" }] },
      created_at: "2026-06-18T10:00:00Z",
    },
  ],
  repos: [
    {
      id: 1,
      name: "IGI.NET",
      html_url: `https://github.com/${GITHUB_USERNAME}/IGI.NET`,
      description: "Comprehensive C# library for Project IGI 2 game servers.",
      stargazers_count: 14,
      fork: false,
      language: "C#",
      pushed_at: "2026-06-18T12:00:00Z",
    },
    {
      id: 2,
      name: "igi2-mef-viewer",
      html_url: `https://github.com/${GITHUB_USERNAME}/igi2-mef-viewer`,
      description: "OpenGL-based 3D model viewer for IGI 2 Covert Strike.",
      stargazers_count: 8,
      fork: false,
      language: "Python",
      pushed_at: "2026-06-18T11:00:00Z",
    },
    {
      id: 3,
      name: "IGOTYOU",
      html_url: `https://github.com/${GITHUB_USERNAME}/IGOTYOU`,
      description: "Next-generation multi-modal accessibility suite for Windows.",
      stargazers_count: 5,
      fork: false,
      language: "Python",
      pushed_at: "2026-06-18T10:00:00Z",
    },
  ],
};
