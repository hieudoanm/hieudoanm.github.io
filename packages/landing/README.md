# @hieudoanm.github.io/landing

Personal site for Hieu Doan — the resume at `/`. Next.js static export deployed
to GitHub Pages (repo-root `docs/` is the Pages source).

## Commands

```bash
pnpm dev        # dev server
pnpm build      # static export → out/
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
pnpm test       # jest
pnpm test:e2e   # playwright
```

## Structure

- `src/app/` — App Router pages (`/` resume, error/not-found states)
- `src/components/routes/resume/` — resume sections + data
- `src/components/layout/RootLayoutClient.tsx` — shell (theme, SW register)
- `public/` — icons, fonts, OG image, `manifest.json`, `sw.js`
- `src-tauri/` — Tauri 2 desktop shell (`frontendDist: ../out`)
- `docs/` — package spec set (see repo-root `docs/` for the org spec)

See `AGENTS.md` for conventions.
