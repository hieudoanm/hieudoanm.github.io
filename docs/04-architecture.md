# 04 — Architecture

- **pnpm workspace + Turborepo** — `packages/**` projects; turbo fans
  out `dev/build/test/lint/typecheck/format`; `test` is serialised.
- **`packages/landing`** — the personal site (resume); static export
  copied to repo-root `docs/` and deployed to GitHub Pages at `/`.
- **`packages/modules`** — shared libraries (`css`, `frontend`, `lodash`)
  consumed via `workspace:*`.
- **`examples/`** — standalone runnable configs referenced by skills.
- **`.agents/` + `.skills/`** — the agent operating system: persona →
  workflow → skill → examples, enforced by `validate.py`.
- **`/docs/` spec dir** — tracked product docs; `.gitignore` excepts
  top-level `docs/*.md` while ignoring stray build output.

---

## Workspace map

```
hieudoanm.github.io/
├── packages/
│   ├── landing/    # personal site (resume) — Next.js static export
│   └── modules/    # shared libs: css, frontend, lodash, …
├── examples/       # runnable docker/ci/nginx configs
├── .agents/        # personas + workflows + validate.py + TREE.md
├── .skills/        # per-stack playbooks + TREE.md
└── docs/           # tracked *.md product docs
```

## Build graph

```
pnpm install → turbo pipeline
  dev (watch) · build (prod) · test (serial) · lint · typecheck · format
        │
        ▼
packages/landing → static export (out/) → Pages artifact → GitHub Pages (/)
legacy releases → tagged artifacts (app-<platform>-<category>-<name>-latest)
```

## Key decisions

- **Landing-first site:** `packages/landing` is a single Next.js static
  export served at the user-site root; no per-app `/open/<app>/` routes.
- **Modules over duplication:** shared UI/css/lodash live in
  `packages/modules` consumed via `workspace:*`.
- **Agent OS as code:** personas/workflows/skills are files with
  frontmatter, validated by `validate.py` — conventions are executable,
  not tribal.
- **Examples over snippets:** `examples/` holds runnable multi-file
  artifacts so skills stay under 200 lines.
- **Docs dir:** `/docs/` holds the tracked product spec; `.gitignore`
  ignores stray build output there except `docs/*.md`.
