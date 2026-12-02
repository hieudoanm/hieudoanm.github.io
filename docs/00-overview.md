# 00 — Overview

Product vision and scope for `hieudoanm.github.io`.

- **What it is:** the `hieudoanm` org hub — a pnpm + Turborepo monorepo
  hosting the personal site (`packages/landing`, the resume at `/`),
  shared modules, runnable `examples/` configs, and the org-wide agent
  system (`.agents/` personas+workflows, `.skills/` tech playbooks).
- **Why it exists:** one workspace to build, test and release org
  projects, plus a consistent agent operating system for the org.
- **Surfaces:** `packages/landing` (Next.js → GitHub Pages at `/`),
  `packages/modules`, `examples/`.
- **Scope boundary:** `/docs/` at repo root holds the tracked product
  spec in markdown (see `.gitignore` exceptions for stray output).
