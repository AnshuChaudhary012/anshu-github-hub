import reposSnapshot from "@/data/repos.json";
import profileSnapshot from "@/data/profile.json";
import type { GitHubProfile, ProjectRepo } from "./types";

const GITHUB_USERNAME = "AnshuChaudhary012";

const FEATURED_REPOS = new Set([
  "localtunes-react",
  "speakeasy",
  "WorkSpace-Project_Management_SaaS",
  "Anshu-portfolio",
  "Herbert",
  "Noble-Mind",
]);

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#a855f7",
  Shell: "#22c55e",
  Other: "#64748b",
};

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? LANGUAGE_COLORS.Other;
}

export function formatTitle(name: string): string {
  const cleaned = name
    .replace(/^[-_]+|[-_]+$/g, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || name;
}

export function inferCategory(repo: {
  name: string;
  description?: string | null;
  language?: string | null;
  isFork?: boolean;
}): ProjectRepo["category"] {
  const n = repo.name.toLowerCase();
  const d = (repo.description || "").toLowerCase();
  if (
    n.includes("react") ||
    n.includes("next") ||
    n.includes("usestate") ||
    n.includes("useeffect") ||
    n.includes("useref") ||
    n.includes("usecontext") ||
    n.includes("useparams") ||
    n.includes("usesearchparams") ||
    (n.includes("portfolio") && repo.language === "TypeScript") ||
    d.includes("react")
  ) {
    return "React & Next.js";
  }
  if (
    n.includes("gsap") ||
    n.includes("animation") ||
    n.includes("hover") ||
    n.includes("slider")
  ) {
    return "Motion & UI";
  }
  if (
    n.includes("music") ||
    n.includes("localtunes") ||
    n.includes("speakeasy") ||
    n.includes("workspace") ||
    n.includes("bill") ||
    n.includes("wallet") ||
    n.includes("cafe") ||
    n.includes("dashboard") ||
    n.includes("task")
  ) {
    return "Apps & SaaS";
  }
  if (
    n.includes("bash") ||
    n.includes("cource") ||
    n.includes("test") ||
    n === "sample" ||
    n === "new.." ||
    n === "newfile" ||
    n === "nothing" ||
    repo.isFork
  ) {
    return "Practice & Misc";
  }
  if (repo.language === "JavaScript") {
    return "JavaScript";
  }
  return "HTML & CSS";
}

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics?: string[];
}

export async function getAllProjects(): Promise<{
  projects: ProjectRepo[];
  source: "live" | "snapshot";
  syncedAt: string;
}> {
  const snapshotMap = new Map<string, ProjectRepo>(
    (reposSnapshot as ProjectRepo[]).map((r) => [r.name, r])
  );

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=public&sort=pushed`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "anshu-github-hub-nextjs",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`GitHub API responded with ${res.status}`);
    }

    const liveRepos = (await res.json()) as GitHubApiRepo[];
    if (!Array.isArray(liveRepos) || liveRepos.length === 0) {
      throw new Error("GitHub API returned empty list");
    }

    const merged: ProjectRepo[] = liveRepos
      .filter((r) => !r.private)
      .map((r) => {
        const snap = snapshotMap.get(r.name);
        const lang = r.language || snap?.language || "Other";
        const desc = r.description?.trim() || snap?.description || "";
        const category =
          snap?.category ??
          inferCategory({
            name: r.name,
            description: desc,
            language: lang,
            isFork: r.fork,
          });
        const homepage = r.homepage?.trim() || snap?.homepageUrl || "";
        const displayName = snap?.displayName || formatTitle(r.name);
        const summary =
          desc ||
          snap?.summary ||
          `${displayName} — ${lang === "Other" ? "Web" : lang} project${
            homepage ? " deployed live on Vercel." : " on GitHub."
          }`;

        return {
          name: r.name,
          displayName,
          description: desc,
          summary,
          url: r.html_url,
          homepageUrl: homepage,
          language: lang,
          category,
          stars: r.stargazers_count ?? 0,
          forks: r.forks_count ?? 0,
          isFork: Boolean(r.fork),
          isArchived: Boolean(r.archived),
          isFeatured: snap?.isFeatured ?? FEATURED_REPOS.has(r.name),
          createdAt: r.created_at,
          updatedAt: r.updated_at,
          pushedAt: r.pushed_at,
          topics: Array.isArray(r.topics) ? r.topics : snap?.topics ?? [],
        };
      });

    merged.sort(
      (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
    );

    return {
      projects: merged,
      source: "live",
      syncedAt: new Date().toISOString(),
    };
  } catch {
    return {
      projects: [...(reposSnapshot as ProjectRepo[])].sort(
        (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
      ),
      source: "snapshot",
      syncedAt: new Date().toISOString(),
    };
  }
}

export async function getProfile(): Promise<GitHubProfile> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "anshu-github-hub-nextjs",
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Profile fetch failed");
    const data = (await res.json()) as Partial<GitHubProfile>;
    return {
      ...profileSnapshot,
      ...data,
      bio: data.bio?.trim() || profileSnapshot.bio,
      name: data.name?.trim() || profileSnapshot.name,
      blog: data.blog?.trim() || profileSnapshot.blog,
    } as GitHubProfile;
  } catch {
    return profileSnapshot as GitHubProfile;
  }
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
