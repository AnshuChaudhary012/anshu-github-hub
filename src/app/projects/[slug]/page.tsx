import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Code2,
  ExternalLink,
  FileCode2,
  Folder,
  GitBranch,
  GitFork,
  Layers,
  Package,
  Star,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import {
  ProjectCopyButton,
  ProjectMediaViewer,
} from "@/components/ProjectDetailActions";
import { ReadmeViewer } from "@/components/ReadmeViewer";
import {
  formatBytes,
  formatShortDate,
  getAllProjects,
  getLanguageColor,
  getProfile,
  getProjectBySlug,
  getRelatedProjects,
  getTechBadgeClass,
} from "@/lib/github";

export const revalidate = 3600;

export async function generateStaticParams() {
  const { projects } = await getAllProjects();
  return projects.map((project) => ({
    slug: project.name,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found — Anshu Chaudhary" };
  }
  return {
    title: `${project.displayName} — Anshu Chaudhary`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project, allProjects }, profile] = await Promise.all([
    getProjectBySlug(slug),
    getProfile(),
  ]);

  if (!project) {
    notFound();
  }

  const idx = allProjects.findIndex((p) => p.name === project.name);
  const prevProject = idx > 0 ? allProjects[idx - 1] : null;
  const nextProject =
    idx >= 0 && idx < allProjects.length - 1 ? allProjects[idx + 1] : null;
  const related = getRelatedProjects(project, allProjects, 3);

  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar
        username={profile.login}
        profileUrl={profile.html_url}
        repoCount={allProjects.length}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Back link */}
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-muted sm:text-sm">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-medium text-muted transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-mono text-foreground">{project.name}</span>
        </nav>

        {/* Header */}
        <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 text-xs font-semibold text-foreground">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: getLanguageColor(project.language) }}
                  aria-hidden="true"
                />
                {project.category}
              </span>
              {project.homepageUrl && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Live on Web
                </span>
              )}
              {project.isFork && (
                <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle px-2.5 py-1 text-xs text-muted">
                  <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                  Forked Repository
                </span>
              )}
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {project.displayName}
            </h1>
            <p className="mt-1.5 font-mono text-xs text-muted sm:text-sm">
              {profile.login}/{project.name}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.summary}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {project.homepageUrl && (
              <a
                href={project.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-400"
              >
                Open Live Site
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-elevated"
            >
              View on GitHub
              <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>
            <ProjectCopyButton url={project.homepageUrl || project.url} />
          </div>
        </header>

        {/* Main 2-column content */}
        <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div className="min-w-0 space-y-8">
            {/* Screenshot & Interactive Preview */}
            {(project.screenshotUrl || project.homepageUrl) && (
              <ProjectMediaViewer
                displayName={project.displayName}
                homepageUrl={project.homepageUrl}
                screenshotUrl={project.screenshotUrl}
              />
            )}

            {/* What's Used in This Project */}
            <section
              aria-labelledby="whats-used-heading"
              className="rounded-2xl border border-border-subtle bg-surface p-6"
            >
              <div className="mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-sky-500" aria-hidden="true" />
                <h2
                  id="whats-used-heading"
                  className="text-lg font-semibold text-foreground"
                >
                  What&apos;s Used in This Project
                </h2>
              </div>

              {project.techStack.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-semibold ${getTechBadgeClass(tech)}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted">
                  No specific libraries detected yet for this repository.
                </p>
              )}

              {project.dependencies.length > 0 && (
                <div className="mt-5 border-t border-border-subtle pt-4">
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
                    <Package className="h-3.5 w-3.5" aria-hidden="true" />
                    package.json dependencies
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.dependencies.map((dep) => (
                      <span
                        key={dep}
                        className="rounded-md border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {dep}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* README / What is in this project */}
            <section
              aria-labelledby="readme-heading"
              className="rounded-2xl border border-border-subtle bg-surface p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-emerald-500" aria-hidden="true" />
                  <h2
                    id="readme-heading"
                    className="text-lg font-semibold text-foreground"
                  >
                    What&apos;s Inside This Project
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-muted">README</span>
              </div>

              {project.readme ? (
                <ReadmeViewer markdown={project.readme} />
              ) : (
                <div className="space-y-2 text-sm leading-relaxed text-muted">
                  <p>{project.summary}</p>
                  <p>
                    This repository does not currently include a README file on GitHub. You can explore the source files listed below or open the repository directly on GitHub.
                  </p>
                </div>
              )}
            </section>

            {/* Repository File Structure */}
            {project.files.length > 0 && (
              <section
                aria-labelledby="files-heading"
                className="overflow-hidden rounded-2xl border border-border-subtle bg-surface"
              >
                <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-5 w-5 text-violet-500" aria-hidden="true" />
                    <h2
                      id="files-heading"
                      className="text-lg font-semibold text-foreground"
                    >
                      Repository Files
                    </h2>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    {project.files.length} items
                  </span>
                </div>

                <ul className="divide-y divide-border-subtle">
                  {project.files.map((file) => {
                    const isDir = file.type === "dir";
                    const fileUrl = `${project.url}/${isDir ? "tree" : "blob"}/${project.defaultBranch}/${encodeURIComponent(file.name)}`;
                    return (
                      <li key={file.name}>
                        <a
                          href={fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-3 px-6 py-2.5 text-sm transition hover:bg-surface-elevated"
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {isDir ? (
                              <Folder
                                className="h-4 w-4 shrink-0 text-sky-500"
                                aria-hidden="true"
                              />
                            ) : (
                              <FileCode2
                                className="h-4 w-4 shrink-0 text-muted"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate font-mono text-xs text-foreground sm:text-sm">
                              {file.name}
                            </span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-muted">
                            {isDir ? "folder" : formatBytes(file.size)}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar Metadata */}
          <aside className="space-y-5">
            {/* Language breakdown */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-5">
              <h2 className="text-sm font-semibold text-foreground">
                Languages Used
              </h2>
              {project.languageBreakdown.length > 0 ? (
                <>
                  <div className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                    {project.languageBreakdown.map((slice) => (
                      <div
                        key={slice.name}
                        title={`${slice.name}: ${slice.percentage}%`}
                        style={{
                          width: `${Math.max(slice.percentage, 2)}%`,
                          backgroundColor: getLanguageColor(slice.name),
                        }}
                      />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {project.languageBreakdown.map((slice) => (
                      <li
                        key={slice.name}
                        className="flex items-center justify-between text-xs"
                      >
                        <span className="inline-flex items-center gap-2 text-foreground">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: getLanguageColor(slice.name) }}
                            aria-hidden="true"
                          />
                          {slice.name}
                        </span>
                        <span className="font-mono text-muted">
                          {slice.percentage}%
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-2 text-xs text-muted">
                  Primary language: {project.language}
                </p>
              )}
            </div>

            {/* Repository Details */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-5">
              <h2 className="text-sm font-semibold text-foreground">
                Project Info
              </h2>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">Classification</dt>
                  <dd className="font-semibold text-foreground">
                    {project.category}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <Star className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                    Stars
                  </dt>
                  <dd className="font-mono font-semibold text-foreground">
                    {project.stars}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <GitFork className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                    Forks
                  </dt>
                  <dd className="font-mono font-semibold text-foreground">
                    {project.forks}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <GitBranch className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
                    Branch
                  </dt>
                  <dd className="font-mono text-foreground">
                    {project.defaultBranch}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    Created
                  </dt>
                  <dd className="font-mono text-foreground">
                    {formatShortDate(project.createdAt)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="inline-flex items-center gap-1.5 text-muted">
                    <Calendar className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    Last Pushed
                  </dt>
                  <dd className="font-mono text-foreground">
                    {formatShortDate(project.pushedAt)}
                  </dd>
                </div>
              </dl>
            </div>

            {project.topics.length > 0 && (
              <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                <h2 className="text-sm font-semibold text-foreground">Topics</h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-600 dark:text-sky-400"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Related Projects */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-border-subtle pt-10">
            <h2 className="mb-5 text-xl font-bold tracking-tight text-foreground">
              Similar Projects
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.name}
                  href={`/projects/${encodeURIComponent(rel.name)}`}
                  className="project-card group flex flex-col overflow-hidden rounded-2xl"
                >
                  {rel.screenshotUrl && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-surface-elevated">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={rel.screenshotUrl}
                        alt={`Screenshot of ${rel.displayName}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <span className="text-[11px] font-medium text-sky-500">
                      {rel.category}
                    </span>
                    <h3 className="mt-1 truncate text-base font-semibold text-foreground group-hover:text-sky-500">
                      {rel.displayName}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">
                      {rel.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6"
        >
          {prevProject ? (
            <Link
              href={`/projects/${encodeURIComponent(prevProject.name)}`}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-foreground transition hover:border-border-strong sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 text-muted" aria-hidden="true" />
              {prevProject.displayName}
            </Link>
          ) : (
            <span />
          )}
          {nextProject && (
            <Link
              href={`/projects/${encodeURIComponent(nextProject.name)}`}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-foreground transition hover:border-border-strong sm:text-sm"
            >
              {nextProject.displayName}
              <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>

      <Footer
        profile={profile}
        source="snapshot"
        syncedAt={project.pushedAt}
      />
    </div>
  );
}
