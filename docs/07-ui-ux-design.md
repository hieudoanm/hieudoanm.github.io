# 07 — UI/UX Design

- **Landing site** — `packages/landing` uses Tailwind CSS 4 + DaisyUI 5
  with the single `hieudoanm` light theme on `<html>`
  (`data-theme="hieudoanm"` in `app/layout.tsx`); teal brand; no CSS
  modules; shared UI lives in `packages/modules` (`frontend`, `css`);
  design conventions live in `.skills/` per stack.
- **Layout** — resume view centers a `max-w-4xl` column; section headings
  use an eyebrow label + icon tile pattern (`SectionHeading`); projects
  use a responsive card grid with 2:1 screenshots.
- **Icons** — `react-icons/pi` (Phosphor); font is Be Vietnam Pro via
  `next/font/google`.
- **Accessibility** — semantic sections with `aria-labelledby`,
  `rel="noreferrer"` on external links, lazy-loaded images.
- **Profile/Pages** — GitHub-rendered README + the Pages-hosted site;
  keep the "ai-unslop" style (no filler, real content).
- **Agent docs** — `.agents/`/`.skills/` files are kept under ~200 lines,
  bullet-first, with quick-start checklists.
