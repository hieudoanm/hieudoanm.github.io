# 05 — Data Model

- **Apps** — identified by `app-<platform>-<category>-<name>`; each has
  hybrid/headless/native variants where applicable and a release channel.
- **Modules** — `packages/modules/*` publish workspace libraries
  (`@hieudoanm.github.io/<name>`-style); consumed via `workspace:*`.
- **Data packs** — `packages/data/*` bundle domain datasets (github,
  world.bank, machine-learning, …) for apps/modules.
- **Examples** — path-shaped runnable artifacts (`examples/docker/
compose/<db>/`, `examples/ci/<lang>/`) linked from skills.
- **Agent metadata** — personas/workflows/skills carry frontmatter
  validated by `.agents/scripts/validate.py`.
