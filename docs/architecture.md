# Architecture — hieudoanm.github.io

## Workspace map

```
hieudoanm.github.io/
├── packages/
│   ├── app/        # Next.js app variants (hybrid/headless/native)
│   ├── modules/    # shared libs: css, frontend, lodash, …
│   ├── cli/        # jack CLI (+ bash variant)
│   ├── data/       # domain data packs
│   └── watch/      # device integrations (garmin)
├── examples/       # runnable docker/ci/nginx configs
├── .agents/        # personas + workflows + validate.py + TREE.md
├── .skills/        # per-stack playbooks + TREE.md
└── docs/           # gitignored site export + tracked *.md product docs
```

## Build graph

```
pnpm install → turbo pipeline
  dev (watch) · build (prod) · test (serial) · lint · typecheck · format
        │
        ▼
packages/app → static export → GitHub Pages (/open/<app>/)
release workflow → tagged artifacts (app-<platform>-<category>-<name>-latest)
```

## Key decisions

- **Hybrid-first apps:** one codebase ships web/desktop/mobile variants —
  platform differences live in the variant packages.
- **Modules over duplication:** shared UI/css/lodash live in
  `packages/modules` consumed via `workspace:*`.
- **Agent OS as code:** personas/workflows/skills are files with
  frontmatter, validated by `validate.py` — conventions are executable,
  not tribal.
- **Examples over snippets:** `examples/` holds runnable multi-file
  artifacts so skills stay under 200 lines.
- **Docs dir split:** `/docs/` is the gitignored export of the docs app;
  `.gitignore` excepts `docs/*.md` so the product spec lives in the
  standard location without tracking build output.
