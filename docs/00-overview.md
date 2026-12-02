# 00 — Overview

Product vision and scope for `hieudoanm.github.io`.

- **What it is:** the `hieudoanm` org hub — a pnpm + Turborepo monorepo
  producing the "Open" apps (hybrid web/desktop/mobile variants), shared
  modules, CLI tooling, data packs, runnable `examples/` configs, and the
  org-wide agent system (`.agents/` personas+workflows, `.skills/`
  tech playbooks).
- **Why it exists:** one workspace to build, test and release every Open
  project, plus a consistent agent operating system for the org.
- **Surfaces:** `packages/app` (Next.js variants), `packages/modules`,
  `packages/cli`, `packages/data`, `examples/`; deployed to GitHub Pages.
- **Scope boundary:** `/docs/` at repo root is a gitignored local build
  output for the docs app variant — product docs live here in tracked
  markdown (see `.gitignore` exceptions).
