# 04 — Architecture

See [architecture.md](architecture.md) for details.

- **Next.js 16 App Router + static export** — `output: 'export'`,
  `trailingSlash`, React Compiler; no server runtime.
- **`src/app/`** — routes: `/` (resume), `/projects`, error/loading states,
  `robots.txt`.
- **`src/components/routes/`** — route-level views: `resume/`, `projects/`.
- **`src/components/`** — atoms/molecules/organisms/layout/templates in Atomic
  Design style.
- **`src/hooks/`** — `useSWRegister` only.
- **`public/`** — icons, fonts, OG image, `manifest.json`, `sw.js`, `projects/`
  screenshots.
- **`src-tauri/`** — optional Tauri 2 desktop shell over `out/`.
- **Deploy** — `.github/workflows/ci.yaml` builds and uploads
  `packages/landing/out` as the Pages artifact.
