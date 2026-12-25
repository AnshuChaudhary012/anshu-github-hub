"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, ExternalLink, GitFork, Star } from "lucide-react";
import { formatShortDate, getLanguageColor, getTechBadgeClass } from "@/lib/github";
import type { ProjectRepo, ViewMode } from "@/lib/types";

interface ProjectCardProps {
  project: ProjectRepo;
  viewMode: ViewMode;
}

export function ProjectCard({ project, viewMode }: ProjectCardProps) {
  const langColor = getLanguageColor(project.language);
  const href = `/projects/${encodeURIComponent(project.name)}`;

  if (viewMode === "list") {
    return (
      <article className="project-card flex flex-col gap-3 rounded-xl px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3.5">
          {project.screenshotUrl && (
            <Link
              href={href}
              className="hidden h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-border-subtle bg-surface-elevated sm:block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.screenshotUrl}
                alt={`Screenshot of ${project.displayName}`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </Link>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-semibold text-foreground sm:text-base">
                <Link href={href} className="transition hover:text-sky-500">
                  {project.displayName}
                </Link>
              </h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-elevated px-2 py-0.5 text-[11px] font-medium text-foreground">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: langColor }}
                  aria-hidden="true"
                />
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
            {project.techStack.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className={`rounded border px-1.5 py-0 text-[10px] font-medium ${getTechBadgeClass(tech)}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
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
          <Link
            href={href}
            className="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-3 py-1 text-xs font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:text-sky-400"
          >
            Details
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </Link>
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
            Code
            <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="project-card group flex h-full flex-col overflow-hidden rounded-2xl">
      {project.screenshotUrl && (
        <Link
          href={href}
          className="relative block aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-surface-elevated"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.screenshotUrl}
            alt={`Live screenshot of ${project.displayName}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            Live
          </span>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-5">
        <header className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: langColor }}
              aria-hidden="true"
            />
            {project.category}
          </span>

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
            {!project.screenshotUrl && project.homepageUrl && (
              <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
                Live
              </span>
            )}
          </div>
        </header>

        <div className="mt-3 min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-foreground">
            <Link href={href} className="transition hover:text-sky-500">
              {project.displayName}
            </Link>
          </h3>
          <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
            {project.name}
            {project.isFork ? " · fork" : ""}
          </p>
          <p className="project-card-clamp mt-2 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>

          {project.techStack.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className={`rounded-md border px-2 py-0.5 text-[10px] font-medium ${getTechBadgeClass(tech)}`}
                >
                  {tech}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="rounded-md border border-border-subtle px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  +{project.techStack.length - 4}
                </span>
              )}
            </div>
          )}
        </div>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3.5">
          <div className="flex items-center gap-1.5">
            <Link
              href={href}
              className="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-2.5 py-1 text-xs font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:text-sky-400"
            >
              Details
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </Link>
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

          <span className="font-mono text-[10px] text-muted">
            {formatShortDate(project.pushedAt)}
          </span>
        </footer>
      </div>
    </article>
  );
}
