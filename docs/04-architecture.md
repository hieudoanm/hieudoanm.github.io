# 04 — Architecture

See [`architecture.md`](architecture.md) for details.

- **pnpm workspace + Turborepo** — `packages/**` projects; turbo fans
  out `dev/build/test/lint/typecheck/format`; `test` is serialised.
- **`packages/app`** — Next.js app variants (`hybrid`, and per AGENTS
  `headless`/`native` where present); builds to GitHub Pages.
- **`packages/modules`** — shared libraries consumed via `workspace:*`.
- **`packages/cli` / `packages/data`** — CLI tooling and data packs.
- **`examples/`** — standalone runnable configs referenced by skills.
- **`.agents/` + `.skills/`** — the agent operating system: persona →
  workflow → skill → examples, enforced by `validate.py`.
- **`/docs/` build output** — gitignored; `.gitignore` excepts top-level
  `docs/*.md` so this spec set is tracked alongside the ignored site
  export.
