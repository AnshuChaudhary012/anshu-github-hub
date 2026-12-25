"use client";

import { ArrowUpRight, Calendar, ExternalLink, GitFork, Star } from "lucide-react";
import { formatShortDate, getLanguageColor } from "@/lib/github";
import type { ProjectRepo, ViewMode } from "@/lib/types";

interface ProjectCardProps {
  project: ProjectRepo;
  viewMode: ViewMode;
  onSelect: (project: ProjectRepo) => void;
}

export function ProjectCard({ project, viewMode, onSelect }: ProjectCardProps) {
  const langColor = getLanguageColor(project.language);

  if (viewMode === "list") {
    return (
      <article className="project-card flex flex-col gap-3 rounded-xl px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="cursor-pointer text-left transition hover:text-sky-500"
              >
                {project.displayName}
              </button>
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: langColor }}
                aria-hidden="true"
              />
              {project.language}
            </span>
            <span className="rounded-full border border-border-subtle px-2 py-0.5 text-[11px] text-muted">
              {project.category}
            </span>
            {project.isFork && (
              <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle px-2 py-0.5 text-[11px] text-muted">
                <GitFork className="h-3 w-3" aria-hidden="true" />
                Fork
              </span>
            )}
            {project.homepageUrl && (
              <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                Live
              </span>
            )}
          </div>
          <p className="mt-1 truncate text-xs text-muted sm:text-sm">
            {project.summary}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-muted">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {formatShortDate(project.pushedAt)}
          </span>
          {project.stars > 0 && (
            <span className="inline-flex items-center gap-1 font-mono text-xs text-amber-600 dark:text-amber-400">
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              {project.stars}
            </span>
          )}
          {project.homepageUrl && (
            <a
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400"
            >
              Demo
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground transition hover:border-border-strong"
          >
            Source
            <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="project-card flex h-full flex-col rounded-2xl p-5">
      <header className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: langColor }}
              aria-hidden="true"
            />
            {project.language}
          </span>
          <span className="rounded-full border border-border-subtle px-2 py-0.5 text-[11px] text-muted">
            {project.category}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {project.stars > 0 && (
            <span
              title={`${project.stars} star${project.stars === 1 ? "" : "s"}`}
              className="inline-flex items-center gap-0.5 font-mono text-xs text-amber-600 dark:text-amber-400"
            >
              <Star className="h-3 w-3 fill-current" aria-hidden="true" />
              {project.stars}
            </span>
          )}
          {project.homepageUrl && (
            <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              Live
            </span>
          )}
        </div>
      </header>

      <div className="mt-3.5 min-w-0 flex-1">
        <h3 className="truncate text-base font-semibold text-foreground">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="cursor-pointer text-left transition hover:text-sky-500"
          >
            {project.displayName}
          </button>
        </h3>
        <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
          {project.name}
          {project.isFork ? " · fork" : ""}
        </p>
        <p className="project-card-clamp mt-2.5 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>
      </div>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3.5">
        <div className="flex items-center gap-2">
          {project.homepageUrl && (
            <a
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-1 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400"
            >
              Live
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground transition hover:border-border-strong"
          >
            Code
            <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
          </a>
        </div>

        <span className="font-mono text-[11px] text-muted">
          {formatShortDate(project.pushedAt)}
        </span>
      </footer>
    </article>
  );
}
