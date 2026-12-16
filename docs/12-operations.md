# 12 — Operations

- **Lockfile:** `pnpm-workspace.yaml` owns `allowBuilds`/`overrides` —
  change those, never hand-edit `pnpm-lock.yaml` for them.
- **Agent system health:** run `python3 .agents/scripts/validate.py`
  after touching `.agents/` or `.skills/`.
- **Release naming:** keep `app-<platform>-<category>-<name>` consistent
  across CI, README table, and Pages links.
- **Port clashes:** turbo `test` is serialised deliberately — don't
  parallelise it back.
- **Monitoring:** GitHub Pages serves static assets; no runtime to
  monitor. CI run status on `master` is the health signal.
- **Security:** no secrets, no user data, no API surface. Keep
  dependencies minimal; review Dependabot alerts.
- **Rollback:** Pages redeploys from `master`; releases are immutable
  tags — publish a new tag rather than mutating old ones.

---

## Workspace commands

```bash
pnpm install
pnpm dev          # turbo watch
pnpm build        # production build across packages
pnpm test         # serialised test run
pnpm lint && pnpm typecheck && pnpm format
```

Per-package scripts run via `pnpm --filter <pkg> <script>`; the landing
dev server is `pnpm dev` in `packages/landing` (port 3000) or `make
start-docs` from repo root.

## Landing checks

```bash
cd packages/landing
pnpm typecheck && pnpm lint && pnpm test && pnpm build   # build → out/
pnpm test:e2e                                       # Playwright (needs browsers)
```

## Content updates

- Resume data — `src/components/routes/resume/*` data modules in
  `packages/landing`.
- Project catalog — `src/components/routes/projects/data.ts`.
- Screenshots — `public/projects/<slug>.png` (1280×640).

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
