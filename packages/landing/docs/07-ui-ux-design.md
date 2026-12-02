# 07 — UI/UX Design

- **Theme:** single DaisyUI `hieudoanm` light theme on `<html>`
  (`data-theme="hieudoanm"` in `app/layout.tsx`); teal brand.
- **Styling:** Tailwind CSS 4 + DaisyUI 5, `globals.css` + `themes.css` font
  tokens; no CSS modules.
- **Layout:** resume view centers a `max-w-4xl` column; section headings use an
  eyebrow label + icon tile pattern (`SectionHeading`).
- **Projects:** responsive card grid; each card shows the 2:1 screenshot, title,
  description, and Visit/Source links.
- **Icons:** `react-icons/pi` (Phosphor).
- **Accessibility:** semantic sections with `aria-labelledby`,
  `rel="noreferrer"` on external links, lazy-loaded images.
