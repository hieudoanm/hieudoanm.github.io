# 09 — Testing Strategy

- **Workspace tests** — `pnpm test` (turbo, serialised) across packages;
  each package owns its framework.
- **Landing unit tests** — Jest + Testing Library, component render
  tests colocated in `__tests__/` next to sources.
- **Landing e2e** — `e2e/home.spec.ts` (Playwright) — title + screenshot
  at `/`.
- **Static checks** — `tsc --noEmit`, `eslint`, `prettier`; run
  `pnpm lint && pnpm typecheck` per package.
- **Agent validation** — `python3 .agents/scripts/validate.py` for
  metadata/links/workflow routes.
- **Release verification** — tagged releases must carry the expected
  `app-<platform>-<category>-<name>` artifacts.
- **Acceptance:** `pnpm lint && pnpm typecheck && pnpm test && pnpm
build` green at the root; `packages/landing` build produces a complete
  static `out/` with only intended routes (`/`, `/_not-found`,
  `/robots.txt`, `/projects`).
