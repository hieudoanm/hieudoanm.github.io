# 04 — Architecture

See [`architecture.md`](architecture.md) for details.

- **pnpm workspace + Turborepo** — `packages/**` projects; turbo fans
  out `dev/build/test/lint/typecheck/format`; `test` is serialised.
- **`packages/landing`** — the personal site (resume); static export
  copied to repo-root `docs/` and deployed to GitHub Pages at `/`.
- **`packages/modules`** — shared libraries consumed via `workspace:*`.
- **`packages/cli` / `packages/data`** — CLI tooling and data packs.
- **`examples/`** — standalone runnable configs referenced by skills.
- **`.agents/` + `.skills/`** — the agent operating system: persona →
  workflow → skill → examples, enforced by `validate.py`.
- **`/docs/` spec dir** — tracked product docs; `.gitignore` excepts
  top-level `docs/*.md` while ignoring stray build output.
