# 08 — Tech Stack

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Monorepo   | pnpm workspaces + Turborepo                         |
| Web        | Next.js (app variants), React, TypeScript           |
| Modules    | Shared TS/CSS/lodash-style libs                     |
| Examples   | Docker Compose, Dockerfiles, CI configs             |
| Agent OS   | `.agents/` personas/workflows, `.skills/` playbooks |
| Deploy     | GitHub Pages + tagged GitHub releases               |
| Validation | `.agents/scripts/validate.py`                       |
