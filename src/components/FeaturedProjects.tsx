"use client";

import { ArrowUpRight, ExternalLink, Sparkles, Star } from "lucide-react";
import { getLanguageColor } from "@/lib/github";
import type { ProjectRepo } from "@/lib/types";

interface FeaturedProjectsProps {
  projects: ProjectRepo[];
  onSelect: (project: ProjectRepo) => void;
}

export function FeaturedProjects({ projects, onSelect }: FeaturedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section
      id="featured"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      aria-labelledby="featured-heading"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-500">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Spotlight
          </div>
          <h2
            id="featured-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            Featured Projects
          </h2>
          <p className="mt-1 text-sm text-muted">
            Handpicked builds highlighting React, TypeScript, Tailwind CSS, and full app UIs.
          </p>
        </div>
        <a
          href="#projects"
          className="text-sm font-medium text-sky-500 transition hover:underline"
        >
          View full directory &rarr;
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.name}
            className="project-card flex flex-col rounded-2xl p-5"
          >
            <header className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: getLanguageColor(project.language) }}
                    aria-hidden="true"
                  />
                  {project.language}
                </span>
                <h3 className="mt-2.5 truncate text-lg font-semibold text-foreground">
                  {project.displayName}
                </h3>
                <p className="font-mono text-[11px] text-muted truncate">
                  {project.name}
                </p>
              </div>
              {project.stars > 0 && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-mono text-xs font-medium text-amber-600 dark:text-amber-400">
                  <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                  {project.stars}
                </span>
              )}
            </header>

            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
              {project.summary}
            </p>

            <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
              {project.homepageUrl && (
                <a
                  href={project.homepageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-border-strong"
              >
                Code
                <ExternalLink className="h-3 w-3 text-muted" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="ml-auto cursor-pointer text-xs font-medium text-sky-500 transition hover:underline"
              >
                Details
              </button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
