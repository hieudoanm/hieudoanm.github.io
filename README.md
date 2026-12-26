# hieudoanm.github.io

[![CI](https://github.com/hieudoanm/hieudoanm.github.io/actions/workflows/ci.yaml/badge.svg?branch=master)](https://github.com/hieudoanm/hieudoanm.github.io/actions/workflows/ci.yaml?branch=master) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Topics: `github-pages`, `nextjs`, `personal-site`, `monorepo`, `pnpm`

Personal site and project portfolio — resume at `/`, project showcase at
`/projects`. Deployed to GitHub Pages at <https://hieudoanm.github.io/>.

![hieudoanm.github.io](assets/branding/png/og.png)

## Screenshots

| | |
| --- | --- |
| ![Project portfolio — 51 public repositories](packages/landing/screenshots/01-projects.png) | ![Home — interactive resume](packages/landing/screenshots/00-home.png) |
| ![Downloads — release artifacts across apps](packages/landing/screenshots/02-downloads.png) |  |


## Features

- **Resume home** — profile, experience, and selected projects rendered at `/`.
- **Projects showcase** — 50+ public projects at `/projects`, grouped by
  domain with minimal, list, gallery, and hex views. Source data lives in
  `packages/landing/public/projects/projects.csv`.
- **PWA** — manifest, service worker, and a full PNG icon set generated from
  the canonical branding in `assets/`.
- **Static export** — Next.js `output: "export"`, no server features; CI
  builds `packages/landing/out/` and deploys to GitHub Pages on `master`.

## Get Started

```bash
pnpm install
pnpm --filter @hieudoanm.github.io/landing dev    # or: pnpm dev
pnpm typecheck && pnpm lint && pnpm test && pnpm build
```

Branding is sourced from `assets/branding/svg/` — after editing an SVG run:

```bash
assets/svg-to-png.sh   # SVG -> PNG renders (needs librsvg)
assets/sync-assets.sh  # branding -> packages/landing/public (needs magick for favicon.ico)
```

## Repository layout

```txt
packages/landing/   # Next.js static-export site -> GitHub Pages
assets/             # canonical branding SVG/PNG sources + sync scripts
examples/           # runnable multi-file configs (Docker, CI, nginx)
.agents/ .skills/   # agent personas, workflows, and stack playbooks
docs/               # product spec set (00-12)
```

## License

[MIT](LICENSE)
