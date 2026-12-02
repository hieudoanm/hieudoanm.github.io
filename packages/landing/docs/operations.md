# Operations — packages/landing

- **Local dev:** `pnpm dev` (port 3000); `make start-docs` from repo root.
- **Checks:** `pnpm typecheck && pnpm lint && pnpm test && pnpm build`.
- **E2E:** `pnpm test:e2e` (Playwright; needs browsers installed).
- **Deploy:** push to `master` → `ci.yaml` builds + deploys Pages.
- **Content:** resume data in `src/components/routes/resume/`; project catalog
  in `src/components/routes/projects/data.ts`; screenshots in
  `public/projects/`.
- **Tauri:** `pnpm tauri` / `pnpm tauri:build` for the optional desktop shell
  (not deployed by CI).
