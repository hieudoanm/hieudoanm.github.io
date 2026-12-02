# 01 — Requirements

## Functional requirements

- **FR-1** `/` renders the resume: profile header, experience, skills, selected
  projects, education — all static, no client data fetching.
- **FR-2** `/projects` lists every public project grouped by section (Data
  Science, Applications, Showcase, Companion Apps) with screenshot, description,
  site and repository links.
- **FR-3** Static export (`output: 'export'`) deployable to any static host;
  canonical URL `https://hieudoanm.github.io/`.
- **FR-4** PWA basics: `manifest.json`, icons, `sw.js` offline shell.
- **FR-5** Error surfaces: `not-found`, `error`, `forbidden`, `unauthorized`,
  `global-error`, `loading`, `default` routes.

## Non-functional requirements

- **NFR-1** Arrow functions only; explicit types on exports; files ≤ 200 lines
  (org agent rules).
- **NFR-2** No runtime dependencies beyond Next.js/React; content is
  compile-time data modules.
- **NFR-3** `pnpm typecheck`, `lint`, `test`, `build` green.
- **NFR-4** Mobile-first responsive; single `hieudoanm` DaisyUI theme.
- **NFR-5** No secrets, no analytics, no telemetry.
