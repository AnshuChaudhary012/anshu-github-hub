import Image from "next/image";
import { ArrowDownRight, ExternalLink, FolderGit2, Globe, Sparkles, Star } from "lucide-react";
import type { GitHubProfile } from "@/lib/types";

interface HeroProps {
  profile: GitHubProfile;
  stats: {
    totalRepos: number;
    liveCount: number;
    languageCount: number;
    totalStars: number;
  };
  source: "live" | "snapshot";
}

export function Hero({ profile, stats, source }: HeroProps) {
  return (
    <section
      id="top"
      className="hero-grid relative overflow-x-clip border-b border-border-subtle"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-28 -z-10 mx-auto h-72 max-w-4xl rounded-full bg-sky-500/12 blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-border-strong shadow-sm">
                <Image
                  src={profile.avatar_url}
                  alt={profile.name}
                  fill
                  sizes="56px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {source === "live" ? "Synced live with GitHub API" : "GitHub Snapshot Ready"}
              </div>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Every project by{" "}
              <span className="bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio} Explore a complete, searchable directory of all{" "}
              <strong className="font-semibold text-foreground">
                {stats.totalRepos} public repositories
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-foreground">
                {stats.liveCount} live Vercel deployments
              </strong>{" "}
              — from React hooks and SaaS interfaces to GSAP motion experiments.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
              >
                Browse All {stats.totalRepos} Projects
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-border-strong hover:bg-surface-elevated"
              >
                GitHub Profile
                <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
              </a>
              {profile.blog && (
                <a
                  href={profile.blog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-muted transition hover:text-foreground"
                >
                  Main Portfolio
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
              <div className="flex items-center justify-between text-muted">
                <span className="text-xs font-medium uppercase tracking-wider">Public Repos</span>
                <FolderGit2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-foreground">
                {stats.totalRepos}
              </p>
              <p className="mt-1 text-xs text-muted">Indexed automatically</p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
              <div className="flex items-center justify-between text-muted">
                <span className="text-xs font-medium uppercase tracking-wider">Live Demos</span>
                <Globe className="h-4 w-4 text-emerald-500" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-foreground">
                {stats.liveCount}
              </p>
              <p className="mt-1 text-xs text-muted">Hosted on Vercel & Web</p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
              <div className="flex items-center justify-between text-muted">
                <span className="text-xs font-medium uppercase tracking-wider">Languages</span>
                <Sparkles className="h-4 w-4 text-violet-500" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-foreground">
                {stats.languageCount}
              </p>
              <p className="mt-1 text-xs text-muted">JS, TS, HTML, CSS & more</p>
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-xs">
              <div className="flex items-center justify-between text-muted">
                <span className="text-xs font-medium uppercase tracking-wider">Total Stars</span>
                <Star className="h-4 w-4 text-amber-500" aria-hidden="true" />
              </div>
              <p className="mt-3 font-mono text-3xl font-bold tracking-tight text-foreground">
                {stats.totalStars}
              </p>
              <p className="mt-1 text-xs text-muted">Across public repos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
