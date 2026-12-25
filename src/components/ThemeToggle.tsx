"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getEffectiveScheme(metaContent: string): "light" | "dark" {
  if (metaContent === "light" || metaContent === "dark") {
    return metaContent;
  }
  return getSystemScheme();
}

export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const meta = document.querySelector<HTMLMetaElement>(
        'meta[name="color-scheme"]'
      );
      if (meta) {
        meta.content = event.newValue ?? "light dark";
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = () => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (!meta) return;

    const current = getEffectiveScheme(meta.content);
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_KEY);
        meta.content = "light dark";
      } else {
        localStorage.setItem(STORAGE_KEY, target);
        meta.content = target;
      }
    } catch {
      meta.content = target === system ? "light dark" : target;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle color theme"
      title="Toggle light or dark theme"
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface text-foreground transition hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <span className="theme-icon-sun items-center justify-center">
        <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
        <span className="visually-hidden">Switch to light theme</span>
      </span>
      <span className="theme-icon-moon items-center justify-center">
        <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
        <span className="visually-hidden">Switch to dark theme</span>
      </span>
    </button>
  );
}
