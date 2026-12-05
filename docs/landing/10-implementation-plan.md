# 10 — Implementation Plan

Delivered:

1. **Resume** — profile/experience/skills/projects/education sections.
2. **Store → removal** — `/open` + `/app/[slug]` store deleted; package moved
   from `packages/app/hybrid/utilities/docs` to `packages/landing`.
3. **Projects catalog** — `/projects` route listing all public repos.
4. **Deploy** — single `ci.yaml` Pages workflow (build → deploy).

Future: richer project filtering, OG images per route, resume PDF refresh
automation.
