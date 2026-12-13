#!/usr/bin/env bash
# Rebuild the Recurred landing page's media, for every language, from the recurred-ios renders.
#
# In recurred-ios/marketing/screenshot-generator, first run
#   make screenshots-locales                                  # the app's captures, every locale
#   node scripts/render-videos.mjs website/stills website/tour website/duo  # 3D devices, tour, Duo
# (render-videos' LOCALES env narrows the languages). This script then trims, resizes and encodes
# them into public/img/recurred/l10n/<slug>/ and writes utils/recurred/asset-sizes.json, so every
# <img> carries its real width and height (no layout shift).
#
# Usage: scripts/refresh-recurred-screenshots.sh [path-to-recurred-ios/marketing/screenshots/generated]
#        ONLY="en uk" scripts/refresh-recurred-screenshots.sh   # just these site languages
set -euo pipefail

SRC="${1:-$HOME/Projects/recurred-ios/marketing/screenshots/generated}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/public/img/recurred/l10n"
SIZES="$ROOT/utils/recurred/asset-sizes.json"

for tool in magick cwebp ffmpeg; do
  command -v "$tool" >/dev/null || { echo "$tool not found (brew install imagemagick webp ffmpeg)"; exit 1; }
done

# Site slug -> the recurred-ios capture locale (see utils/recurred/locales.ts).
locales=(
  en:en-US ar:ar-SA cs:cs da:da de:de-DE es:es-ES es-mx:es-MX fi:fi fr:fr-FR he:he hi:hi it:it ja:ja ko:ko
  nb:no nl:nl-NL pl:pl pt-br:pt-BR ro:ro ru:ru sv:sv tr:tr uk:uk zh-hans:zh-Hans zh-hant:zh-Hant
)
# 3D phones the page shows (render-videos' website/stills). Add one here when the page adds one.
phones=(home add-subscription import-describe-result analytics-calendar overdue analytics-trends optimizer-summary)

# Encode a transparent PNG trimmed to its content, at a width (q80 colour, lossless-ish alpha).
cutout() { # src dest width
  magick "$1" -trim +repage -resize "$3x>" PNG32:"$2.png"
  cwebp -quiet -q 82 -alpha_q 90 -m 6 "$2.png" -o "$2"
  rm "$2.png"
}

for pair in "${locales[@]}"; do
  slug="${pair%%:*}" capture="${pair#*:}"
  [[ -z "${ONLY:-}" || " $ONLY " == *" $slug "* ]] || continue
  renders="$SRC/website/$capture" captures="$SRC/locales/$capture"
  [[ -d "$renders" ]] || { echo "!!! $slug: no renders in $renders"; exit 1; }
  [[ -f "$captures/mac/mac-home.png" ]] || { echo "!!! $slug: no Mac capture in $captures/mac"; exit 1; }
  [[ -d "$captures/widgets" ]] || { echo "!!! $slug: no widget captures in $captures/widgets"; exit 1; }
  out="$DEST/$slug"
  mkdir -p "$out"
  for screen in "${phones[@]}"; do
    # The hero phone is the page's LCP image, so it gets the most pixels.
    width=600; [[ "$screen" == home ]] && width=760
    cutout "$renders/iphone-$screen.png" "$out/iphone-$screen.webp" "$width"
  done
  cutout "$renders/ipad-home.png" "$out/ipad-home.webp" 1400
  # The Mac window carries its own chrome and a baked shadow on transparency: shown as is.
  # (The Mac captures carry an iCCP chunk ImageMagick warns about; the image itself is fine.)
  magick -quiet "$captures/mac/mac-home.png" -resize 1600x PNG32:"$out/mac-home.png"
  cwebp -quiet -q 82 -alpha_q 90 -m 6 "$out/mac-home.png" -o "$out/mac-home.webp"
  rm "$out/mac-home.png"
  for widget in upnext-medium-01-three-payments-dark thismonth-medium-01-tracking-dark; do
    cwebp -quiet -q 85 -alpha_q 90 -m 6 -resize 728 0 "$captures/widgets/$widget.png" -o "$out/widget-${widget%%-*}.webp"
  done
  # The iPhone Duo (render-videos' website/duo): open and folded stills, and its unfold loop.
  cutout "$renders/duo-open.png" "$out/duo-open.webp" 1200
  cutout "$renders/duo-folded.png" "$out/duo-folded.webp" 600
  ffmpeg -loglevel error -y -i "$renders/duo-unfold.mp4" -c:v libx264 -preset slow -crf 27 -profile:v high \
    -pix_fmt yuv420p -movflags +faststart -an "$out/duo-unfold.mp4"
  ffmpeg -loglevel error -y -i "$renders/duo-unfold.mp4" -frames:v 1 "$out/duo-unfold-poster.png"
  cwebp -quiet -q 80 "$out/duo-unfold-poster.png" -o "$out/duo-unfold-poster.webp"
  rm "$out/duo-unfold-poster.png"
  # The tour: H.264 for every browser, small enough to autoplay on a phone; its first frame is the poster.
  ffmpeg -loglevel error -y -i "$renders/tour.mp4" -c:v libx264 -preset slow -crf 27 -profile:v high \
    -pix_fmt yuv420p -movflags +faststart -an "$out/tour.mp4"
  ffmpeg -loglevel error -y -i "$renders/tour.mp4" -frames:v 1 "$out/tour-poster.png"
  cwebp -quiet -q 80 "$out/tour-poster.png" -o "$out/tour-poster.webp"
  rm "$out/tour-poster.png"
  echo "$slug: $(du -sh "$out" | cut -f1)"
done

# Every language's file of a kind shares its size (same pose, same canvas), so English stands in.
{
  echo "{"
  first=1
  for file in "$DEST"/en/*.webp; do
    name="$(basename "$file" .webp)"
    size="$(magick identify -format '%w, %h' "$file")"
    [[ $first == 1 ]] || echo ","
    printf '  "%s": [%s]' "$name" "$size"
    first=0
  done
  echo
  echo "}"
} > "$SIZES"
echo "Sizes -> ${SIZES#"$ROOT"/}"
echo "Done."
