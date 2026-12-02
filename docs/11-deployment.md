# 11 — Deployment

- **Pages:** `packages/landing` builds to a static export; the repo-root
  `docs/` folder is the Pages source, served at `/`.
- **Releases:** legacy per-app artifacts remain under
  `app-<platform>-<category>-<name>-latest` tags; the README table links
  to them.
- **CI:** `.github/workflows/ci.yaml` builds the site and deploys to
  GitHub Pages on `master`.
- **Local dev:** `make start-docs` runs the landing dev server; its
  export lands in gitignored `/docs/` via `scripts/build-docs.sh`.
