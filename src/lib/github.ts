import reposSnapshot from "@/data/repos.json";
import profileSnapshot from "@/data/profile.json";
import type { GitHubProfile, ProjectCategory, ProjectRepo } from "./types";

const GITHUB_USERNAME = "AnshuChaudhary012";

const FEATURED_REPOS = new Set([
  "localtunes-react",
  "speakeasy",
  "WorkSpace-Project_Management_SaaS",
  "Anshu-portfolio",
  "Herbert",
  "Noble-Mind",
]);

export const STACK_CATEGORIES: ProjectCategory[] = [
  "All",
  "Next.js & React",
  "React",
  "Tailwind CSS",
  "GSAP & Animation",
  "JavaScript Apps",
  "JavaScript",
  "HTML & CSS",
  "Shell / CLI",
  "Open Source / Fork",
  "Other",
];

export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#eab308",
  HTML: "#e34c26",
  HTML5: "#e34c26",
  CSS: "#a855f7",
  CSS3: "#a855f7",
  Shell: "#22c55e",
  Bash: "#22c55e",
  Other: "#64748b",
};

export function getLanguageColor(language: string): string {
  return LANGUAGE_COLORS[language] ?? LANGUAGE_COLORS.Other;
}

export function getTechBadgeClass(tech: string): string {
  const t = tech.toLowerCase();
  if (t === "next.js") {
    return "border-slate-500/30 bg-slate-500/12 text-foreground";
  }
  if (t === "react" || t === "react router") {
    return "border-sky-500/30 bg-sky-500/12 text-sky-600 dark:text-sky-400";
  }
  if (t === "tailwind css") {
    return "border-cyan-500/30 bg-cyan-500/12 text-cyan-700 dark:text-cyan-400";
  }
  if (t === "typescript") {
    return "border-blue-500/30 bg-blue-500/12 text-blue-600 dark:text-blue-400";
  }
  if (t === "vite") {
    return "border-violet-500/30 bg-violet-500/12 text-violet-600 dark:text-violet-400";
  }
  if (t === "gsap" || t === "scrolltrigger" || t === "framer motion" || t === "aos") {
    return "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400";
  }
  if (t === "javascript") {
    return "border-amber-500/30 bg-amber-500/12 text-amber-700 dark:text-amber-400";
  }
  if (t === "html5" || t === "html") {
    return "border-orange-500/30 bg-orange-500/12 text-orange-700 dark:text-orange-400";
  }
  if (t === "css3" || t === "css" || t === "sass") {
    return "border-purple-500/30 bg-purple-500/12 text-purple-700 dark:text-purple-400";
  }
  return "border-border-subtle bg-surface-elevated text-muted";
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
  if (n.includes("next") || d.includes("next.js")) return "Next.js & React";
  if (
    n.includes("react") ||
    n.includes("usestate") ||
    n.includes("useeffect") ||
    n.includes("useref") ||
    n.includes("usecontext") ||
    n.includes("useparams") ||
    n.includes("usesearchparams") ||
    d.includes("react")
  ) {
    return "React";
  }
  if (n.includes("gsap") || n.includes("animation")) return "GSAP & Animation";
  if (n.includes("tailwind") || d.includes("tailwind")) return "Tailwind CSS";
  if (repo.language === "Shell" || n.includes("bash")) return "Shell / CLI";
  if (repo.isFork) return "Open Source / Fork";
  if (repo.language === "JavaScript") return "JavaScript";
  if (repo.language === "HTML" || repo.language === "CSS") return "HTML & CSS";
  return "Other";
}

interface GitHubApiRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  default_branch?: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count?: number;
  fork: boolean;
  archived: boolean;
  private: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  topics?: string[];
}

let cachedProjectsResult: {
  data: { projects: ProjectRepo[]; source: "live" | "snapshot"; syncedAt: string };
  expiresAt: number;
} | null = null;

let cachedProfileResult: {
  data: GitHubProfile;
  expiresAt: number;
} | null = null;

export async function getAllProjects(): Promise<{
  projects: ProjectRepo[];
  source: "live" | "snapshot";
  syncedAt: string;
}> {
  if (cachedProjectsResult && Date.now() < cachedProjectsResult.expiresAt) {
    return cachedProjectsResult.data;
  }

  const snapshotList = reposSnapshot as ProjectRepo[];
  const snapshotMap = new Map<string, ProjectRepo>(
    snapshotList.map((r) => [r.name, r])
  );

  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&type=public&sort=pushed`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "anshu-github-hub-nextjs",
        },
        signal: AbortSignal.timeout(4000),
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
        const lang = snap?.language || r.language || "Other";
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
          `${displayName} — built with ${lang === "Other" ? "web technologies" : lang}${
            homepage ? ", deployed live on the web." : "."
          }`;

        return {
          name: r.name,
          displayName,
          description: desc,
          summary,
          url: r.html_url,
          homepageUrl: homepage,
          language: lang,
          languageBreakdown: snap?.languageBreakdown ?? [],
          category,
          techStack: snap?.techStack ?? (lang !== "Other" ? [lang] : []),
          dependencies: snap?.dependencies ?? [],
          files: snap?.files ?? [],
          readme: snap?.readme ?? "",
          defaultBranch: r.default_branch || snap?.defaultBranch || "main",
          stars: r.stargazers_count ?? 0,
          forks: r.forks_count ?? 0,
          openIssues: r.open_issues_count ?? snap?.openIssues ?? 0,
          isFork: Boolean(r.fork),
          isArchived: Boolean(r.archived),
          isFeatured: snap?.isFeatured ?? FEATURED_REPOS.has(r.name),
          createdAt: r.created_at,
          updatedAt: r.updated_at,
          pushedAt: r.pushed_at,
          topics: Array.isArray(r.topics) ? r.topics : snap?.topics ?? [],
          screenshotUrl: snap?.screenshotUrl ?? "",
        };
      });

    merged.sort(
      (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
    );

    const result = {
      projects: merged,
      source: "live" as const,
      syncedAt: new Date().toISOString(),
    };
    cachedProjectsResult = { data: result, expiresAt: Date.now() + 60 * 60 * 1000 };
    return result;
  } catch {
    const result = {
      projects: [...snapshotList].sort(
        (a, b) => new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
      ),
      source: "snapshot" as const,
      syncedAt: new Date().toISOString(),
    };
    cachedProjectsResult = { data: result, expiresAt: Date.now() + 5 * 60 * 1000 };
    return result;
  }
}

export async function getProjectBySlug(slug: string): Promise<{
  project: ProjectRepo | null;
  allProjects: ProjectRepo[];
}> {
  const { projects } = await getAllProjects();
  const decoded = decodeURIComponent(slug);
  const project =
    projects.find((p) => p.name === decoded) ??
    projects.find((p) => p.name.toLowerCase() === decoded.toLowerCase()) ??
    null;
  return { project, allProjects: projects };
}

export function getRelatedProjects(
  project: ProjectRepo,
  allProjects: ProjectRepo[],
  limit = 3
): ProjectRepo[] {
  return allProjects
    .filter((p) => p.name !== project.name)
    .map((candidate) => {
      let score = 0;
      if (candidate.category === project.category) score += 5;
      if (candidate.homepageUrl) score += 1;
      for (const tech of candidate.techStack) {
        if (project.techStack.includes(tech)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.candidate);
}

export async function getProfile(): Promise<GitHubProfile> {
  if (cachedProfileResult && Date.now() < cachedProfileResult.expiresAt) {
    return cachedProfileResult.data;
  }
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "anshu-github-hub-nextjs",
      },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("Profile fetch failed");
    const data = (await res.json()) as Partial<GitHubProfile>;
    const profile = {
      ...profileSnapshot,
      ...data,
      bio: data.bio?.trim() || profileSnapshot.bio,
      name: data.name?.trim() || profileSnapshot.name,
      blog: data.blog?.trim() || profileSnapshot.blog,
    } as GitHubProfile;
    cachedProfileResult = { data: profile, expiresAt: Date.now() + 60 * 60 * 1000 };
    return profile;
  } catch {
    const profile = profileSnapshot as GitHubProfile;
    cachedProfileResult = { data: profile, expiresAt: Date.now() + 5 * 60 * 1000 };
    return profile;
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

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
