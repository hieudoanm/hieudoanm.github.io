# 01 — Requirements

## Functional requirements

- **FR-1** pnpm + Turborepo workspace: `pnpm dev|build|test|lint|
typecheck|format` fan out across `packages/**`.
- **FR-2** The landing site (`packages/landing`) builds to a static
  export (`output: 'export'`) deployed to GitHub Pages at `/`; canonical
  URL `https://hieudoanm.github.io/`.
- **FR-3** `/` renders the resume — profile header, experience, skills,
  selected projects, education — all static, no client data fetching.
- **FR-4** `/projects` lists every public project grouped by section
  (Data Science, Applications, Showcase, Companion Apps) with screenshot,
  description, site and repository links.
- **FR-5** PWA basics: `manifest.json`, icons, `sw.js` offline shell.
- **FR-6** Error surfaces: `not-found`, `error`, `forbidden`,
  `unauthorized`, `global-error`, `loading`, `default` routes.
- **FR-7** Legacy per-app release artifacts remain published under the
  `app-<platform>-<category>-<name>-latest` naming; no new app releases
  are cut.
- **FR-8** Shared modules (`css`, `frontend`, `lodash`, …) consumable by
  apps via workspace deps.
- **FR-9** `examples/` holds runnable multi-file configs (Docker, CI,
  nginx) linked from skills.
- **FR-10** Agent system: personas (`.agents/persona`), workflows
  (`.agents/workflows`), skills (`.skills/**`) validated by
  `.agents/scripts/validate.py`.

## Non-functional requirements

- **NFR-1** Functions ≤ 30 lines, files ≤ 200 lines (org-wide agent rules).
- **NFR-2** Explicit types; flat structures; explicit error handling;
  arrow functions only.
- **NFR-3** `pnpm lint`, `typecheck`, `test` green; turbo `test` is
  serialised to avoid port clashes.
- **NFR-4** `pnpm-workspace.yaml` owns `allowBuilds`/`overrides` — never
  edit the lockfile for those.
- **NFR-5** Landing: no runtime dependencies beyond Next.js/React;
  content is compile-time data modules; mobile-first responsive; single
  `hieudoanm` DaisyUI theme.
- **NFR-6** No secrets, no analytics, no telemetry committed or shipped.
