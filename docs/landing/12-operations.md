# 12 — Operations

- **Monitoring:** GitHub Pages serves static assets; no runtime to monitor. CI
  run status on `master` is the health signal.
- **Security:** no secrets, no user data, no API surface. Keep dependencies
  minimal; review Dependabot alerts.
- **Rollback:** revert the commit on `master` — Pages redeploys the previous
  `out/` automatically.
- **Content updates:** edit the data modules under `src/components/routes/`;
  screenshots go in `public/projects/`.
