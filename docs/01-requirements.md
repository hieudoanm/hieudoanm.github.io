# 01 — Requirements

## Functional requirements

- **FR-1** pnpm + Turborepo workspace: `pnpm dev|build|test|lint|
typecheck|format` fan out across `packages/**`.
- **FR-2** Open apps ship as hybrid variants and deploy to GitHub Pages
  under `/open/<app>/`.
- **FR-3** Release artifacts per app published to tagged GitHub releases
  (`app-<platform>-<category>-<name>-latest` naming).
- **FR-4** Shared modules (`css`, `frontend`, `lodash`, …) consumable by
  apps via workspace deps.
- **FR-5** `examples/` holds runnable multi-file configs (Docker, CI,
  nginx) linked from skills.
- **FR-6** Agent system: personas (`.agents/persona`), workflows
  (`.agents/workflows`), skills (`.skills/**`) validated by
  `.agents/scripts/validate.py`.

## Non-functional requirements

- **NFR-1** Functions ≤ 30 lines, files ≤ 200 lines (org-wide agent rules).
- **NFR-2** Explicit types; flat structures; explicit error handling.
- **NFR-3** `pnpm lint`, `typecheck`, `test` green; turbo `test` is
  serialised to avoid port clashes.
- **NFR-4** `pnpm-workspace.yaml` owns `allowBuilds`/`overrides` — never
  edit the lockfile for those.
- **NFR-5** No secrets committed.
