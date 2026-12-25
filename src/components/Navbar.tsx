import Link from "next/link";
import { Code2, ExternalLink } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  username: string;
  profileUrl: string;
  repoCount: number;
}

export function Navbar({ username, profileUrl, repoCount }: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-40 border-b border-border-subtle backdrop-blur-md"
      style={{ backgroundColor: "var(--surface-header)" }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-foreground"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/15 text-sky-500 ring-1 ring-sky-500/30">
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm sm:text-base">
            Anshu<span className="text-sky-500">.dev</span>
          </span>
          <span className="hidden rounded-full border border-border-subtle bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted sm:inline-flex">
            {repoCount} repos
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-muted md:flex"
        >
          <Link href="/#featured" className="transition hover:text-foreground">
            Featured
          </Link>
          <Link href="/#projects" className="transition hover:text-foreground">
            All Projects
          </Link>
          <Link href="/#stats" className="transition hover:text-foreground">
            Insights
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-3.5 text-xs font-medium text-foreground transition hover:border-border-strong hover:bg-surface-elevated sm:text-sm"
          >
            <span className="hidden sm:inline">@{username}</span>
            <span className="sm:hidden">GitHub</span>
            <ExternalLink className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
