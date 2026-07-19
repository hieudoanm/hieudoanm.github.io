# 05 — Data Model

- **Site** — `packages/landing` is the single deployed surface (resume at
  `/`, catalog at `/projects`); legacy apps were identified by
  `app-<platform>-<category>-<name>` with tagged releases.
- **Landing content** — compile-time TypeScript data modules, no database,
  no API:
  - `routes/resume/*` — `ResumeProfile`, `ResumeExperience`,
    `ResumeSkillGroup`, `ResumeProject`, `ResumeEducation` interfaces +
    data (`profile.ts`, `experience.ts`, `skills.ts`, `projects.ts`,
    `education.ts`, `data.ts` barrel).
  - `routes/projects/data.ts` — `Project` entries: `slug`, `title`,
    `emoji`, `description`, `url`, `repo`, `section` (Data Science /
    Applications / Showcase / Companion Apps).
  - Assets — `public/projects/<slug>.png` screenshots (1280×640).
- **Modules** — `packages/modules/*` publish workspace libraries
  (`@hieudoanm.github.io/<name>`-style); consumed via `workspace:*`.
- **Examples** — path-shaped runnable artifacts (`examples/docker/
compose/<db>/`, `examples/ci/<lang>/`) linked from skills.
- **Agent metadata** — personas/workflows/skills carry frontmatter
  validated by `.agents/scripts/validate.py`.
