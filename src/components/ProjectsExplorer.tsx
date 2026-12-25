"use client";

import { useMemo, useState } from "react";
import {
  Globe,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { FeaturedProjects } from "./FeaturedProjects";
import { LanguageStats } from "./LanguageStats";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import type {
  ProjectCategory,
  ProjectRepo,
  SortOption,
  ViewMode,
} from "@/lib/types";

interface ProjectsExplorerProps {
  projects: ProjectRepo[];
}

const CATEGORIES: ProjectCategory[] = [
  "All",
  "React & Next.js",
  "Apps & SaaS",
  "JavaScript",
  "Motion & UI",
  "HTML & CSS",
  "Practice & Misc",
];

export function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [language, setLanguage] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [liveOnly, setLiveOnly] = useState(false);
  const [hideForks, setHideForks] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectRepo | null>(
    null
  );

  const featured = useMemo(
    () => projects.filter((p) => p.isFeatured).slice(0, 6),
    [projects]
  );

  const availableLanguages = useMemo(() => {
    const set = new Set(projects.map((p) => p.language));
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const map = new Map<ProjectCategory, number>();
    map.set("All", projects.length);
    for (const p of projects) {
      map.set(p.category, (map.get(p.category) ?? 0) + 1);
    }
    return map;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (language !== "All" && p.language !== language) return false;
      if (liveOnly && !p.homepageUrl) return false;
      if (hideForks && p.isFork) return false;
      if (q) {
        const haystack =
          `${p.name} ${p.displayName} ${p.summary} ${p.language} ${p.category} ${p.topics.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "stars":
        sorted.sort(
          (a, b) =>
            b.stars - a.stars ||
            new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
        );
        break;
      case "name-asc":
        sorted.sort((a, b) => a.displayName.localeCompare(b.displayName));
        break;
      case "name-desc":
        sorted.sort((a, b) => b.displayName.localeCompare(a.displayName));
        break;
      case "oldest":
        sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case "updated":
      default:
        sorted.sort(
          (a, b) =>
            new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime()
        );
        break;
    }
    return sorted;
  }, [projects, query, category, language, liveOnly, hideForks, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    category !== "All" ||
    language !== "All" ||
    liveOnly ||
    hideForks;

  const resetFilters = () => {
    setQuery("");
    setCategory("All");
    setLanguage("All");
    setLiveOnly(false);
    setHideForks(false);
    setSortBy("updated");
  };

  const handleLanguageFromStats = (nextLang: string) => {
    setLanguage(nextLang);
    const el = document.getElementById("projects");
    if (el && nextLang !== "All") {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const statusMessage = `Showing ${filteredProjects.length} of ${projects.length} projects${
    category !== "All" ? ` in ${category}` : ""
  }${language !== "All" ? ` written in ${language}` : ""}${
    liveOnly ? " with live demos" : ""
  }.`;

  return (
    <>
      <FeaturedProjects projects={featured} onSelect={setSelectedProject} />

      <LanguageStats
        projects={projects}
        activeLanguage={language}
        onSelectLanguage={handleLanguageFromStats}
      />

      <section
        id="projects"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        aria-labelledby="all-projects-heading"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="all-projects-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              All GitHub Projects
            </h2>
            <p className="mt-1 text-sm text-muted">
              Complete directory of every public repository — click any title for details or preview.
            </p>
          </div>
          <p className="font-mono text-xs text-muted">
            <span className="font-semibold text-foreground">
              {filteredProjects.length}
            </span>{" "}
            / {projects.length} shown
          </p>
        </div>

        {/* Controls Panel */}
        <div className="mb-6 rounded-2xl border border-border-subtle bg-surface p-4 shadow-xs sm:p-5">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_auto_auto]">
            <div className="relative">
              <label htmlFor="project-search" className="visually-hidden">
                Search repositories
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, tech, keyword..."
                className="h-10 w-full rounded-xl border border-border-subtle bg-surface-elevated pr-9 pl-10 text-sm text-foreground placeholder:text-muted focus:border-sky-500 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-surface hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="language-filter" className="visually-hidden">
                Filter by language
              </label>
              <select
                id="language-filter"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-10 w-full cursor-pointer rounded-xl border border-border-subtle bg-surface-elevated px-3 text-sm text-foreground focus:border-sky-500 focus:outline-none md:w-auto"
              >
                {availableLanguages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang === "All" ? "All Languages" : lang}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="visually-hidden">
                Sort repositories
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-10 w-full cursor-pointer rounded-xl border border-border-subtle bg-surface-elevated px-3 text-sm text-foreground focus:border-sky-500 focus:outline-none md:w-auto"
              >
                <option value="updated">Recently Updated</option>
                <option value="stars">Most Starred</option>
                <option value="name-asc">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                <option value="oldest">Oldest First</option>
              </select>
            </div>

            <div
              className="inline-flex h-10 items-center justify-center rounded-xl border border-border-subtle bg-surface-elevated p-1"
              role="group"
              aria-label="Layout view"
            >
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-pressed={viewMode === "grid"}
                title="Grid view"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition ${
                  viewMode === "grid"
                    ? "bg-surface text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                <span className="visually-hidden">Grid view</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-pressed={viewMode === "list"}
                title="List view"
                className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition ${
                  viewMode === "list"
                    ? "bg-surface text-foreground shadow-xs"
                    : "text-muted hover:text-foreground"
                }`}
              >
                <List className="h-4 w-4" aria-hidden="true" />
                <span className="visually-hidden">List view</span>
              </button>
            </div>
          </div>

          {/* Category chips & quick toggles */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
              {CATEGORIES.map((cat) => {
                const count = categoryCounts.get(cat) ?? 0;
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? "border-sky-500 bg-sky-500/15 text-foreground"
                        : "border-border-subtle bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="font-mono text-[10px] opacity-80">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLiveOnly((v) => !v)}
                aria-pressed={liveOnly}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  liveOnly
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "border-border-subtle bg-surface-elevated text-muted hover:text-foreground"
                }`}
              >
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                Live only
              </button>

              <button
                type="button"
                onClick={() => setHideForks((v) => !v)}
                aria-pressed={hideForks}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${
                  hideForks
                    ? "border-sky-500 bg-sky-500/15 text-foreground"
                    : "border-border-subtle bg-surface-elevated text-muted hover:text-foreground"
                }`}
              >
                Hide forks
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-sky-500 hover:bg-sky-500/10"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Single screen reader live region for filter/sort updates */}
        <p role="status" className="visually-hidden">
          {statusMessage}
        </p>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-16 text-center">
            <p className="text-base font-semibold text-foreground">
              No projects matched your filters
            </p>
            <p className="mt-1 text-sm text-muted">
              Try clearing the search query or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-sky-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Show all {projects.length} projects
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                viewMode="grid"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-2.5">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                viewMode="list"
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
