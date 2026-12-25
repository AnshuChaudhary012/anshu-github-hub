export type ProjectCategory =
  | "All"
  | "Next.js & React"
  | "React"
  | "Tailwind CSS"
  | "GSAP & Animation"
  | "JavaScript Apps"
  | "JavaScript"
  | "HTML & CSS"
  | "Shell / CLI"
  | "Open Source / Fork"
  | "Other";

export type SortOption = "updated" | "stars" | "name-asc" | "name-desc" | "oldest";

export type ViewMode = "grid" | "list";

export interface LanguageSlice {
  name: string;
  bytes: number;
  percentage: number;
}

export interface RepoFile {
  name: string;
  type: "file" | "dir" | string;
  size: number;
}

export interface ProjectRepo {
  name: string;
  displayName: string;
  description: string;
  summary: string;
  url: string;
  homepageUrl: string;
  language: string;
  languageBreakdown: LanguageSlice[];
  category: Exclude<ProjectCategory, "All">;
  techStack: string[];
  dependencies: string[];
  files: RepoFile[];
  readme: string;
  defaultBranch: string;
  stars: number;
  forks: number;
  openIssues: number;
  isFork: boolean;
  isArchived: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  topics: string[];
  screenshotUrl: string;
}

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string;
  avatar_url: string;
  html_url: string;
  location: string | null;
  blog: string;
  company: string | null;
  public_repos: number;
  followers: number;
  following: number;
}
