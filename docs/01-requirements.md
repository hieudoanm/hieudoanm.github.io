# 01 — Requirements

## Functional requirements

- **FR-1** pnpm + Turborepo workspace: `pnpm dev|build|test|lint|
typecheck|format` fan out across `packages/**`.
- **FR-2** The landing site (`packages/landing`) builds to a static
  export deployed to GitHub Pages at `/`.
- **FR-3** Legacy per-app release artifacts remain published under the
  `app-<platform>-<category>-<name>-latest` naming; no new app releases
  are cut.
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
