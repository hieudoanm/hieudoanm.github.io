# 02 — Features

| Feature           | Surface            | Description                                 |
| ----------------- | ------------------ | ------------------------------------------- |
| Open apps         | `packages/app`     | Hybrid apps (Lingo, Docs, …) → Pages        |
| Shared modules    | `packages/modules` | css/frontend/lodash/etc. workspace libs     |
| CLI tooling       | `packages/cli`     | `jack` CLI (+ bash variant)                 |
| Data packs        | `packages/data`    | github/world.bank/machine-learning datasets |
| Runnable examples | `examples/`        | Docker Compose, Dockerfiles, CI pipelines   |
| Agent OS          | `.agents/`         | Personas + change-type workflows            |
| Skill library     | `.skills/`         | Per-stack playbooks (≤200 lines each)       |
| Validator         | `.agents/scripts/` | `validate.py` checks agent metadata + links |
