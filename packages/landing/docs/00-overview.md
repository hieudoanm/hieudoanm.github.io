# 00 — Overview

- **What it is:** the personal site for Hieu Doan — a resume at `/` and a
  `/projects` catalog of all public repositories, deployed as a static Next.js
  export to GitHub Pages.
- **Why it exists:** single canonical web presence for the profile; replaces the
  per-app `/open/<app>/` store that was removed.
- **Surfaces:** `packages/landing` only. No API, no accounts, no server runtime.
- **Scope boundary:** repo-root `docs/` holds the org product spec; this
  directory documents the landing package itself.
