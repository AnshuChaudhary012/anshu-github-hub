"use client";

import { getLanguageColor } from "@/lib/github";
import type { ProjectRepo } from "@/lib/types";

interface LanguageStatsProps {
  projects: ProjectRepo[];
  activeLanguage: string;
  onSelectLanguage: (language: string) => void;
}

export function LanguageStats({
  projects,
  activeLanguage,
  onSelectLanguage,
}: LanguageStatsProps) {
  const counts = new Map<string, number>();
  const years = new Map<string, number>();
  let liveCount = 0;

  for (const repo of projects) {
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    const year = new Date(repo.createdAt).getFullYear();
    if (!Number.isNaN(year)) {
      years.set(String(year), (years.get(String(year)) ?? 0) + 1);
    }
    if (repo.homepageUrl) liveCount += 1;
  }

  const total = projects.length || 1;
  const languages = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  const sortedYears = Array.from(years.entries()).sort((a, b) =>
    a[0].localeCompare(b[0])
  );
  const maxYearCount = Math.max(...sortedYears.map(([, c]) => c), 1);

  return (
    <section
      id="stats"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      aria-labelledby="stats-heading"
    >
      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-2xl border border-border-subtle bg-surface p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2
                id="stats-heading"
                className="text-lg font-semibold text-foreground"
              >
                Language Breakdown
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Click any language below to filter all {projects.length} repositories.
              </p>
            </div>
            {activeLanguage !== "All" && (
              <button
                type="button"
                onClick={() => onSelectLanguage("All")}
                className="cursor-pointer text-xs font-medium text-sky-500 hover:underline"
              >
                Reset filter
              </button>
            )}
          </div>

          <div
            className="mt-5 flex h-3.5 w-full overflow-hidden rounded-full bg-surface-elevated"
            role="img"
            aria-label="Repository language distribution bar"
          >
            {languages.map(([lang, count]) => (
              <button
                key={lang}
                type="button"
                onClick={() =>
                  onSelectLanguage(activeLanguage === lang ? "All" : lang)
                }
                title={`${lang}: ${count} repos (${Math.round((count / total) * 100)}%)`}
                className="h-full cursor-pointer transition-opacity hover:opacity-80"
                style={{
                  width: `${(count / total) * 100}%`,
                  backgroundColor: getLanguageColor(lang),
                }}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {languages.map(([lang, count]) => {
              const selected = activeLanguage === lang;
              const pct = Math.round((count / total) * 100);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onSelectLanguage(selected ? "All" : lang)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    selected
                      ? "border-sky-500 bg-sky-500/12 text-foreground"
                      : "border-border-subtle bg-surface-elevated text-muted hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: getLanguageColor(lang) }}
                    aria-hidden="true"
                  />
                  <span>{lang}</span>
                  <span className="font-mono text-[11px] opacity-80">
                    {count} · {pct}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-surface p-6">
          <h3 className="text-lg font-semibold text-foreground">
            Shipping Velocity
          </h3>
          <p className="mt-0.5 text-xs text-muted">
            Repositories created by year &amp; live deployment rate
          </p>

          <div className="mt-5 space-y-3.5">
            {sortedYears.map(([year, count]) => (
              <div key={year}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-foreground">
                    {year}
                  </span>
                  <span className="font-mono text-muted">{count} repos</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400"
                    style={{ width: `${(count / maxYearCount) * 100}%` }}
                  />
                </div>
              </div>
            ))}

            <div className="mt-4 flex items-center justify-between rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2.5 text-xs">
              <span className="text-muted">Live Deployment Rate</span>
              <span className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {Math.round((liveCount / total) * 100)}% ({liveCount}/{projects.length})
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
