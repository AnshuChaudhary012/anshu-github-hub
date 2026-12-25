# Anshu Chaudhary — GitHub Projects Hub

A modern Next.js (App Router) showcase of all public GitHub repositories and live Vercel deployments by [Anshu Chaudhary](https://github.com/AnshuChaudhary012).

## Features

- **All Public Repositories Included**: Displays all 78+ public GitHub repos with automatic live syncing via the GitHub REST API (ISR every hour) and a built-in local snapshot fallback.
- **Modular React Components**: Built with clean, reusable React components (`Navbar`, `Hero`, `FeaturedProjects`, `LanguageStats`, `ProjectsExplorer`, `ProjectCard`, `ProjectModal`, `ThemeToggle`, `Footer`).
- **Search, Filter & Sort**: Instant search, category chips, interactive language breakdown filtering, live-demo-only filter, fork toggle, sorting (Recently Updated, Stars, Name, Oldest), and Grid/List view switching.
- **Native Project Modal**: Accessible `<dialog>` details view with repository stats, topics, copyable URL, and an optional live Vercel preview iframe.
- **Light & Dark Theme**: Follows OS preference by default using CSS `color-scheme` and `light-dark()` with a persistent, FOUC-free toggle.

## Tech Stack

- **Framework**: Next.js (App Router)
- **UI**: React 19 & Tailwind CSS v4
- **Icons**: Lucide React
- **Language**: TypeScript

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
