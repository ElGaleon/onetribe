#!/bin/sh
# Genera <nome>-thumb.webp accanto a ogni jpg/png in public/images (sponsor esclusi: già webp leggeri).
# Rilanciabile: salta le miniature già aggiornate. Uso: sh scripts/make-thumbs.sh
cd "$(dirname "$0")/../public/images" || exit 1
find . -type f \( -name '*.jpg' -o -name '*.png' \) ! -name '*-thumb.*' | while read -r f; do
  out="${f%.*}-thumb.webp"
  [ "$out" -nt "$f" ] && continue
  case "$f" in
    ./players/*) w=480 ;;   # card giocatore (~14rem)
    *) w=800 ;;             # card squadra/news/galleria
  esac
  cwebp -quiet -q 72 -resize "$w" 0 -metadata none "$f" -o "$out" && echo "$out"
done
