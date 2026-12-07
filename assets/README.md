# assets/

Branding sources for hieudoanm.github.io.

## Layout

```text
assets/
├── branding/
│   ├── svg/    # canonical SVG sources (logo, favicon, square, og)
│   └── png/    # rendered PNGs — generated, do not edit by hand
├── svg-to-png.sh    # every */svg/*.svg -> sibling */png/*.png (rsvg-convert)
└── sync-assets.sh   # branding SVGs -> packages/landing/public (icons, og, favicon)
```

## Brand mark

The logo/favicon glyph is the hieudoanm.github.io mark. When the mark changes, source the
glyph from a **`react-icons/pi` (Phosphor) icon SVG** — the same icon set the
landing page uses — not a hand-drawn path. Keep the brand's background colour
and stroke styling; regenerate PNGs afterwards.

## Regenerate

```bash
assets/svg-to-png.sh     # needs librsvg (brew install librsvg)
assets/sync-assets.sh    # needs rsvg-convert + ImageMagick for favicon.ico
```

`sync-assets.sh` is the only writer of branding files in
`packages/landing/public/`. It copies the branding SVGs, renders the PWA icon
PNGs (`icons/icon-*.png`, `apple-touch-icon.png`), the OG cards
(`og/og.png` at 1280x640, `og.png` at 1200x630), and builds `favicon.ico`
(16/32/48/256) with `magick`. `icons/icon-512x512.svg` is a landing-specific
maskable variant with no assets/ counterpart — edit it in place.

Note: personal site assets
