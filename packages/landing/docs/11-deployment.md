# 11 — Deployment

- **Pages:** `packages/landing` builds via `pnpm build` (static export to
  `out/`); `.github/workflows/ci.yaml` uploads `out/` as the Pages artifact on
  `master` and deploys via `actions/deploy-pages`.
- **Canonical URL:** `https://hieudoanm.github.io/` (user site root — no
  `basePath`).
- **Releases:** none for the site itself; the Tauri shell in `src-tauri/` is not
  part of the Pages pipeline.
- **CI:** quality job (install → typecheck → lint → test → build) then deploy
  job; runs on push and PR to `master`.
