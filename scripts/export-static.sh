#!/usr/bin/env bash
# Builds my-perch.com and writes it out as static files for GitHub Pages.
# Usage: scripts/export-static.sh <output folder> [path to the perch app repo, for the Take 5 page]
set -euo pipefail
OUT=${1:?output folder}; APP=${2:-../perch}; PORT=3311
cd "$(dirname "$0")/.."
rm -rf .output && NITRO_PRESET=node-server bun run build >/dev/null
PORT=$PORT node .output/server/index.mjs >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV' EXIT
for i in $(seq 1 30); do curl -sf -o /dev/null "http://localhost:$PORT/" && break; sleep 0.5; done
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .git ! -name CNAME -exec rm -rf {} +
cp -r .output/public/. "$OUT/"
save(){ mkdir -p "$OUT/$2"; curl -sf "http://localhost:$PORT$1" -o "$OUT/$2/index.html"; }
save / .; save /families families; save /practitioners practitioners; save "/partners?slide=1&step=0&print=false" partners; save /updates updates
curl -s "http://localhost:$PORT/this-page-does-not-exist" -o "$OUT/404.html"
mkdir -p "$OUT/take5"; sed 's#href="\.\./icon-192\.png"#href="/favicon.png"#' "$APP/take5/index.html" > "$OUT/take5/index.html"
mkdir -p "$OUT/img"; cp "$APP/img/perch-logo.png" "$OUT/img/"
touch "$OUT/.nojekyll"
echo "Exported to $OUT"
