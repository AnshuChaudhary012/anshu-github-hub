"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Eye,
  GitFork,
  Star,
  X,
} from "lucide-react";
import { formatShortDate, getHostname, getLanguageColor } from "@/lib/github";
import type { ProjectRepo } from "@/lib/types";

interface ProjectModalProps {
  project: ProjectRepo | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setShowPreview(false);
      setCopiedUrl(null);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without <dialog closedby="any">
    let removePointerListeners: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      removePointerListeners = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      removePointerListeners?.();
    };
  }, [onClose]);

  const copyLink = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      window.setTimeout(() => setCopiedUrl(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      className="project-modal"
      {...({ closedby: "any" } as Record<string, string>)}
    >
      {project && (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-5">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated px-2.5 py-0.5 text-xs font-medium text-foreground">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: getLanguageColor(project.language) }}
                    aria-hidden="true"
                  />
                  {project.language}
                </span>
                <span className="rounded-full border border-border-subtle px-2.5 py-0.5 text-xs text-muted">
                  {project.category}
                </span>
                {project.homepageUrl && (
                  <span className="rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Live on Web
                  </span>
                )}
                {project.isFork && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-border-subtle px-2 py-0.5 text-xs text-muted">
                    <GitFork className="h-3 w-3" aria-hidden="true" />
                    Forked repo
                  </span>
                )}
              </div>
              <h1
                id="project-modal-title"
                className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                {project.displayName}
              </h1>
              <p className="mt-0.5 font-mono text-xs text-muted">
                AnshuChaudhary012/{project.name}
              </p>
            </div>

            <form method="dialog">
              <button
                type="submit"
                value="close"
                aria-label="Close project details"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-elevated text-muted transition hover:border-border-strong hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="overflow-y-auto px-6 py-5">
            <p className="text-sm leading-relaxed text-foreground sm:text-base">
              {project.summary}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Stars
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-mono text-sm font-semibold text-foreground">
                  <Star className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  {project.stars}
                </dd>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Forks
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-mono text-sm font-semibold text-foreground">
                  <GitFork className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                  {project.forks}
                </dd>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Created
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-foreground">
                  <Calendar className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
                  {formatShortDate(project.createdAt)}
                </dd>
              </div>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3">
                <dt className="text-[11px] font-medium uppercase tracking-wider text-muted">
                  Last Pushed
                </dt>
                <dd className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-foreground">
                  <Calendar className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  {formatShortDate(project.pushedAt)}
                </dd>
              </div>
            </dl>

            {project.topics.length > 0 && (
              <div className="mt-5">
                <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
                  Topics
                </h2>
                <div className="flex flex-wrap gap-1.5">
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

            {project.homepageUrl && (
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-muted">
                    Deployment: {getHostname(project.homepageUrl)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPreview((v) => !v)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground transition hover:border-border-strong"
                  >
                    <Eye className="h-3.5 w-3.5 text-sky-500" aria-hidden="true" />
                    {showPreview ? "Hide live preview" : "Load live preview"}
                  </button>
                </div>

                {showPreview && (
                  <div className="mt-3 overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated">
                    <iframe
                      src={project.homepageUrl}
                      title={`${project.displayName} live preview`}
                      className="h-80 w-full bg-white"
                      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      loading="lazy"
                    />
                    <p className="border-t border-border-subtle px-3 py-2 text-[11px] text-muted">
                      If the preview appears blank, that site restricts iframe embedding. Open it directly using the Live Demo button below.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle bg-surface-elevated/60 px-6 py-4">
            {project.homepageUrl && (
              <a
                href={project.homepageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-400 sm:text-sm"
              >
                Open Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-surface-elevated sm:text-sm"
            >
              View on GitHub
              <ExternalLink className="h-4 w-4 text-muted" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => copyLink(project.homepageUrl || project.url)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-muted transition hover:bg-surface-elevated hover:text-foreground"
            >
              {copiedUrl ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  Copied link
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy URL
                </>
              )}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
