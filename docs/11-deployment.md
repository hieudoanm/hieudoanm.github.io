# 11 — Deployment

- **Pages:** app variants build to static output deployed to GitHub
  Pages — Open apps live under `/open/<app>/`.
- **Releases:** per-app artifacts published to tagged GitHub releases
  named `app-<platform>-<category>-<name>-latest`; the README table
  links to them.
- **CI:** turbo pipeline runs checks on push/PR; deploy jobs on `master`.
- **Local docs build:** `make start-docs` runs the docs app variant dev
  server (its export lands in gitignored `/docs/`).
