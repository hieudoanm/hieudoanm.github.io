# 10 — Implementation Plan

Delivered phases:

1. **Workspace** — pnpm + turbo skeleton, `packages/landing` +
   `packages/modules`.
2. **Site** — resume/portfolio landing app; `/open` + `/app/[slug]`
   store deleted and the package consolidated into `packages/landing`.
3. **Projects catalog** — `/projects` route listing all public repos
   with screenshots.
4. **Distribution** — GitHub Pages deploy of the landing export via a
   single `ci.yaml` workflow (build → deploy); legacy per-app artifacts
   remain under `app-<platform>-<category>-<name>-latest` tags.
5. **Agent OS** — `.agents/` personas/workflows, `.skills/` playbooks,
   `examples/` runnable configs, `validate.py`.

Future candidates: richer project filtering, OG images per route,
resume PDF refresh automation, additional site sections, expanded
modules/data, more skills per stack.
