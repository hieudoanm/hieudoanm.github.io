#!/usr/bin/env bash
# Sync canonical branding SVGs into packages/landing/public/.
#
#   assets/branding/svg/logo.svg    -> public/logo.svg, public/favicon.svg,
#                                      public/icons/icon*.{svg,png},
#                                      public/apple-touch-icon.png,
#                                      public/favicon.ico
#   assets/branding/svg/og.svg      -> public/og/og.svg, public/og/og.png,
#                                      public/og.png (1200x630)
#
# Requires rsvg-convert (librsvg); ImageMagick (magick) for favicon.ico.
# No-op when the repo has no packages/landing/public directory.

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BRANDING_SVG="$REPO_ROOT/assets/branding/svg"
PUBLIC_DIR="$REPO_ROOT/packages/landing/public"
ICONS_DIR="$PUBLIC_DIR/icons"
OG_DIR="$PUBLIC_DIR/og"

if [ ! -d "$PUBLIC_DIR" ]; then
  echo "no packages/landing/public — nothing to sync"
  exit 0
fi

command -v rsvg-convert >/dev/null 2>&1 || {
  echo "rsvg-convert is required but not installed" >&2
  echo "  macOS:  brew install librsvg" >&2
  exit 1
}

mkdir -p "$ICONS_DIR" "$OG_DIR"

# --- logo / favicon -------------------------------------------------------

cp "$BRANDING_SVG/logo.svg" "$PUBLIC_DIR/logo.svg"
cp "$BRANDING_SVG/favicon.svg" "$PUBLIC_DIR/favicon.svg"
cp "$BRANDING_SVG/logo.svg" "$ICONS_DIR/icon.svg"
echo "copied logo/favicon/icon SVGs"

# PNG icons at the sizes manifest.json + browser conventions expect.
for size in 16 32 48 64 72 96 128 144 152 180 192 256 384 512; do
  rsvg-convert -w "$size" -h "$size" \
    -o "$ICONS_DIR/icon-$size"x"$size.png" \
    "$BRANDING_SVG/logo.svg"
done
cp "$ICONS_DIR/icon-180x180.png" "$PUBLIC_DIR/apple-touch-icon.png"
echo "rendered PNG icons + apple-touch-icon.png"

if command -v magick >/dev/null 2>&1; then
  magick -background none "$BRANDING_SVG/logo.svg" \
    \( -clone 0 -resize 16x16 \) \
    \( -clone 0 -resize 32x32 \) \
    \( -clone 0 -resize 48x48 \) \
    \( -clone 0 -resize 256x256 \) \
    -delete 0 "$PUBLIC_DIR/favicon.ico"
  echo "rendered $PUBLIC_DIR/favicon.ico (16/32/48/256)"
else
  echo "note: 'magick' not found — favicon.ico left unchanged" >&2
fi

# --- og card ---------------------------------------------------------------

cp "$BRANDING_SVG/og.svg" "$OG_DIR/og.svg"
rsvg-convert -o "$OG_DIR/og.png" "$BRANDING_SVG/og.svg"
rsvg-convert -w 1200 -h 630 -o "$PUBLIC_DIR/og.png" "$BRANDING_SVG/og.svg"
echo "rendered og card -> public/og/og.png + public/og.png"
