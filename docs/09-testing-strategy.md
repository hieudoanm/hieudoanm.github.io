# 09 — Testing Strategy

- **Workspace tests** — `pnpm test` (turbo, serialised) across packages;
  each package owns its framework.
- **Static checks** — `pnpm lint`, `pnpm typecheck` per package.
- **Agent validation** — `python3 .agents/scripts/validate.py` for
  metadata/links/workflow routes.
- **Release verification** — tagged releases must carry the expected
  `app-<platform>-<category>-<name>` artifacts.
- **Acceptance:** `pnpm lint && pnpm typecheck && pnpm test && pnpm build`
  green at the root.
