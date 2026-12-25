"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Sparkles, Star } from "lucide-react";
import { getLanguageColor, getTechBadgeClass } from "@/lib/github";
import type { ProjectRepo } from "@/lib/types";

interface FeaturedProjectsProps {
  projects: ProjectRepo[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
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
            Click any card to open its full breakdown, tech stack, files, and README.
          </p>
        </div>
        <a
          href="#projects"
          className="text-sm font-medium text-sky-500 transition hover:underline"
        >
          View all projects &rarr;
        </a>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const href = `/projects/${encodeURIComponent(project.name)}`;
          return (
            <article
              key={project.name}
              className="project-card group flex flex-col overflow-hidden rounded-2xl"
            >
              {project.screenshotUrl && (
                <Link
                  href={href}
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b border-border-subtle bg-surface-elevated"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.screenshotUrl}
                    alt={`Screenshot of ${project.displayName}`}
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
                <header className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-foreground">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: getLanguageColor(project.language) }}
                          aria-hidden="true"
                        />
                        {project.category}
                      </span>
                    </div>
                    <h3 className="mt-2.5 truncate text-lg font-semibold text-foreground">
                      <Link
                        href={href}
                        className="transition hover:text-sky-500"
                      >
                        {project.displayName}
                      </Link>
                    </h3>
                    <p className="truncate font-mono text-[11px] text-muted">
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

                <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                {project.techStack.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${getTechBadgeClass(tech)}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
                  <Link
                    href={href}
                    className="inline-flex items-center gap-1 rounded-full bg-sky-500/12 px-3 py-1.5 text-xs font-semibold text-sky-600 transition hover:bg-sky-500/20 dark:text-sky-400"
                  >
                    Inspect Project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  {project.homepageUrl && (
                    <a
                      href={project.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-600 transition hover:bg-emerald-500/20 dark:text-emerald-400"
                    >
                      Live
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-muted transition hover:text-foreground"
                  >
                    Code
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </footer>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
