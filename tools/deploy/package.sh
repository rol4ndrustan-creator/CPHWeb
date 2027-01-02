#!/usr/bin/env bash
# Builds the whole site for the company domain and packs it into one ZIP for the web root of the hosting.
# Use: bash tools/deploy/package.sh [output.zip]     Other domain: SITE=https://www.example.com bash ...
set -euo pipefail
cd "$(dirname "$0")/../.."
out="$(realpath -m "${1:-cph-website.zip}")"
SITE="${SITE:-https://www.catur-putraharmonis.com}" BASE=/ INDEX=1 NEWS_DIR="${NEWS_DIR:-data/news-seed}" node build.js
cp tools/deploy/htaccess dist/.htaccess
rm -rf dist/admin dist/.nojekyll   # the admin page publishes to GitHub Pages only
if grep -rlq 'github\.io' dist --include='*.html' --include='*.xml' --include='*.txt' --include='*.js'; then echo 'A github.io address is left in the build' >&2; exit 1; fi
python3 tools/deploy/ftp_sync.py --manifest dist   # lets the first automatic update send only what changed
rm -f "$out"; (cd dist && zip -qr "$out" .)
echo "$out"
