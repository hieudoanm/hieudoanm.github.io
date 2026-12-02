# Architecture — packages/landing

## Structure

```
packages/landing/
├── src/
│   ├── app/                  # App Router: /, /projects, error states
│   ├── components/
│   │   ├── atoms/            # GlyphLoading
│   │   ├── layout/           # RootLayoutClient
│   │   ├── organisms/layout/ # Breadcrumb
│   │   ├── routes/resume/    # resume sections + data modules
│   │   ├── routes/projects/  # projects catalog + data
│   │   └── templates/shared/ # ErrorTemplate
│   ├── hooks/useSWRegister.ts
│   └── styles/               # globals.css, themes.css
├── public/                   # icons, fonts, og, manifest, sw.js, projects/
├── e2e/                      # Playwright specs
└── src-tauri/                # optional Tauri 2 desktop shell
```

## Rendering

- Server Components by default; static export at build time.
- Data is compile-time TS modules — zero client fetching.
- `metadataBase` + OG/Twitter cards point at the site root.

## Deployment

`pnpm build` → `out/` → `actions/upload-pages-artifact` →
`actions/deploy-pages`. Repo-root `docs/` is the org spec dir, not the deploy
artifact.
