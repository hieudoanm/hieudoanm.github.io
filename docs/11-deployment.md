# 11 — Deployment

- **Pages:** `packages/landing` builds via `pnpm build` to a static
  export (`packages/landing/out`), uploaded as the Pages artifact by
  `.github/workflows/ci.yaml` and served at `/`; canonical URL is
  `https://hieudoanm.github.io/` (user site root — no `basePath`).
- **CI:** quality job (install → typecheck → lint → test → build) then
  deploy job; runs on push and PR to `master`.
- **Releases:** legacy per-app artifacts remain under
  `app-<platform>-<category>-<name>-latest` tags; the README table links
  to them. The site itself has no releases — Pages only.
- **Local dev:** `pnpm dev` in `packages/landing` (port 3000);
  `make start-docs` from repo root; `pnpm build` in `packages/landing`
  produces the static `out/` export.
