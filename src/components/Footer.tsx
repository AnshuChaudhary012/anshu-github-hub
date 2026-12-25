import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { formatShortDate } from "@/lib/github";
import type { GitHubProfile } from "@/lib/types";

interface FooterProps {
  profile: GitHubProfile;
  source: "live" | "snapshot";
  syncedAt: string;
}

export function Footer({ profile, source, syncedAt }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-border-subtle bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-medium text-foreground">
            {profile.name}{" "}
            <span className="font-mono text-xs text-muted">@{profile.login}</span>
          </p>
          <p className="mt-1 text-xs text-muted">
            Built with Next.js, React &amp; Tailwind CSS · Data{" "}
            {source === "live" ? "synced live from GitHub" : "loaded from snapshot"} on{" "}
            {formatShortDate(syncedAt)}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-foreground"
          >
            GitHub
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          {profile.blog && (
            <a
              href={profile.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition hover:text-foreground"
            >
              Portfolio
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
          <Link href="/#top" className="transition hover:text-foreground">
            Back to top &uarr;
          </Link>
        </div>
      </div>
    </footer>
  );
}
