# 11 — Deployment

- **Pages:** `packages/landing` builds to a static export
  (`packages/landing/out`), uploaded as the Pages artifact by
  `.github/workflows/ci.yaml` and served at `/`.
- **Releases:** legacy per-app artifacts remain under
  `app-<platform>-<category>-<name>-latest` tags; the README table links
  to them.
- **CI:** `.github/workflows/ci.yaml` builds the site and deploys to
  GitHub Pages on `master`.
- **Local dev:** `make start-docs` runs the landing dev server; `pnpm
build` in `packages/landing` produces the static `out/` export.
