# 02 — Features

| Feature           | Surface            | Description                                          |
| ----------------- | ------------------ | ---------------------------------------------------- |
| Personal site     | `packages/landing` | Resume/portfolio Next.js app → Pages at `/`          |
| Projects catalog  | `packages/landing` | `/projects` — all org repos with card images         |
| Contact links     | `packages/landing` | Email, website, GitHub, LinkedIn chips; PDF download |
| PWA               | `packages/landing` | Manifest, icons, service worker (`useSWRegister`)    |
| Error pages       | `packages/landing` | Shared `ErrorTemplate` for 404/403/401/500 states    |
| Shared modules    | `packages/modules` | css/frontend/lodash/etc. workspace libs              |
| Runnable examples | `examples/`        | Docker Compose, Dockerfiles, CI pipelines            |
| Agent OS          | `.agents/`         | Personas + change-type workflows                     |
| Skill library     | `.skills/`         | Per-stack playbooks (≤200 lines each)                |
| Validator         | `.agents/scripts/` | `validate.py` checks agent metadata + links          |
