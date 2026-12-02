# AGENTS.md — packages/landing

Personal site for Hieu Doan: the resume at `/`. The Apps Store that used to live
here (`/open`, `/app/<slug>`) has been removed; developer tools live in the Omni
monorepo (`omni/packages/web` `/apps`).

## Commands

```bash
pnpm dev                    # Start Next.js dev server
pnpm tsc --noEmit           # TypeScript type check
pnpm lint                   # ESLint
pnpm build                  # Static export to out/
pnpm test                   # Vitest unit tests
pnpm test:e2e               # Playwright (home.spec.ts only)
```

## Structure

```text
src/
  app/
    page.tsx                # Resume home — profile, experience, projects
    layout.tsx              # Root layout — site shell inside
                            # RootLayoutClient
  components/
    routes/resume/          # Resume sections + data (ResumeView)
    organisms/layout/       # Docs sidebar Breadcrumb
    atoms/GlyphLoading.tsx  # Loading glyph
    templates/shared/       # Shared ErrorTemplate
    layout/RootLayoutClient.tsx
  hooks/useSWRegister.ts    # Service-worker registration
  styles/
    globals.css             # Tailwind CSS 4 + DaisyUI 5
    themes.css              # single daisyUI `hieudoanm` light theme (teal brand)
                            # + font tokens
public/
  icons/ og/ fonts/         # Site assets
scripts/
  snap.py                  # Firefox screenshot capture via geckodriver (WebDriver)
e2e/home.spec.ts            # Only remaining Playwright spec — covers /
```

## Conventions

- Single light theme: `data-theme="hieudoanm"` on `<html>` in `app/layout.tsx` —
  standard DaisyUI theme block, teal brand.
- Canonical site URL is `https://hieudoanm.github.io/` (GitHub Pages serves the
  repo-root `docs/` build output at the user-site root).

1. Arrow functions only — no `function` keyword
2. Explicit types on all exports — never `any`
3. TailwindCSS v4 + DaisyUI v5 — no CSS modules, no styled-components
4. Icons: `react-icons/pi` (Phosphor)
5. Keep files under 200 lines, functions under 30 lines
6. Mobile-first responsive design

## Validation

`pnpm tsc --noEmit` + `pnpm lint` + `pnpm test` pass; `pnpm build` produces the
static `out/` export.
