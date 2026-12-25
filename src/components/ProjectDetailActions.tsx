"use client";

import { useState } from "react";
import { Check, Copy, Eye, ImageIcon } from "lucide-react";

interface ProjectCopyButtonProps {
  url: string;
  label?: string;
}

export function ProjectCopyButton({
  url,
  label = "Copy Link",
}: ProjectCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 text-xs font-medium text-muted transition hover:border-border-strong hover:text-foreground sm:text-sm"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" aria-hidden="true" />
          {label}
        </>
      )}
    </button>
  );
}

interface ProjectMediaViewerProps {
  displayName: string;
  homepageUrl: string;
  screenshotUrl: string;
}

export function ProjectMediaViewer({
  displayName,
  homepageUrl,
  screenshotUrl,
}: ProjectMediaViewerProps) {
  const [mode, setMode] = useState<"screenshot" | "live">(
    screenshotUrl ? "screenshot" : "live"
  );

  if (!homepageUrl && !screenshotUrl) return null;

  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle bg-surface-elevated/70 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </span>
          <span className="truncate font-mono text-[11px] text-muted">
            {homepageUrl}
          </span>
        </div>

        {screenshotUrl && homepageUrl && (
          <div
            className="inline-flex items-center rounded-full border border-border-subtle bg-surface p-0.5 text-xs"
            role="group"
            aria-label="Preview mode"
          >
            <button
              type="button"
              onClick={() => setMode("screenshot")}
              aria-pressed={mode === "screenshot"}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-medium transition ${
                mode === "screenshot"
                  ? "bg-sky-500 text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <ImageIcon className="h-3 w-3" aria-hidden="true" />
              Screenshot
            </button>
            <button
              type="button"
              onClick={() => setMode("live")}
              aria-pressed={mode === "live"}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 font-medium transition ${
                mode === "live"
                  ? "bg-emerald-500 text-white"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
              Live Site
            </button>
          </div>
        )}
      </div>

      {mode === "screenshot" && screenshotUrl ? (
        <div className="relative aspect-[16/9] w-full bg-surface-elevated">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={screenshotUrl}
            alt={`Live screenshot of ${displayName}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/9] w-full bg-white">
          <iframe
            src={homepageUrl}
            title={`Interactive preview of ${displayName}`}
            className="h-full w-full"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
