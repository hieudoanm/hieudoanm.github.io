# 05 — Data Model

- **Site** — `packages/landing` is the single deployed surface (resume at
  `/`); legacy apps were identified by
  `app-<platform>-<category>-<name>` with tagged releases.
- **Modules** — `packages/modules/*` publish workspace libraries
  (`@hieudoanm.github.io/<name>`-style); consumed via `workspace:*`.
- **Data packs** — `packages/data/*` bundle domain datasets (github,
  world.bank, machine-learning, …) for apps/modules.
- **Examples** — path-shaped runnable artifacts (`examples/docker/
compose/<db>/`, `examples/ci/<lang>/`) linked from skills.
- **Agent metadata** — personas/workflows/skills carry frontmatter
  validated by `.agents/scripts/validate.py`.
