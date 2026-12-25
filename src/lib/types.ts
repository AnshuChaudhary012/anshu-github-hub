export type ProjectCategory =
  | "All"
  | "React & Next.js"
  | "Apps & SaaS"
  | "JavaScript"
  | "Motion & UI"
  | "HTML & CSS"
  | "Practice & Misc";

export type SortOption = "updated" | "stars" | "name-asc" | "name-desc" | "oldest";

export type ViewMode = "grid" | "list";

export interface ProjectRepo {
  name: string;
  displayName: string;
  description: string;
  summary: string;
  url: string;
  homepageUrl: string;
  language: string;
  category: Exclude<ProjectCategory, "All">;
  stars: number;
  forks: number;
  isFork: boolean;
  isArchived: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  topics: string[];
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
