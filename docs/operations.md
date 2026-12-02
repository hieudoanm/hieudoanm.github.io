# Operations — hieudoanm.github.io

## Workspace commands

```bash
pnpm install
pnpm dev          # turbo watch
pnpm build        # production build across packages
pnpm test         # serialised test run
pnpm lint && pnpm typecheck && pnpm format
```

Per-package scripts run via `pnpm --filter <pkg> <script>`; the docs app
dev server is `make start-docs`.

## Agent system

```bash
python3 .agents/scripts/validate.py   # metadata, links, routes, tree
```

Run after editing `.agents/` or `.skills/`; keep playbooks ≤200 lines.

## Releases & deploys

- Tagged releases publish `app-<platform>-<category>-<name>-latest`
  artifacts; README "Open Releases" links must match.
- Pages deploys the landing site on `master`; the static export stays
  local (`packages/landing/out`).

## Debugging

- Build issues: `turbo run build --filter=<pkg>` isolates a package.
- Port clashes in tests: expected — `test` is serialised on purpose.
- Skill/agent issues: `validate.py` reports metadata/link/workflow errors.
