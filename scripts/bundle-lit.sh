#!/usr/bin/env bash
# Rebuild custom_components/aquable/frontend/lit-element.js
#
# The Lovelace cards are plain ES modules with no build step. Lit's npm
# packages use bare imports ("lit-html") that browsers can't resolve, so a
# single pre-bundled file is committed and served by Home Assistant instead
# of loading Lit from a CDN at runtime (which breaks on networks without
# internet access).
#
# Requires Node.js (npx). Usage:
#   scripts/bundle-lit.sh
#
# To change Lit versions, edit the pins below, run the script and commit the
# regenerated file.

set -euo pipefail

LIT_ELEMENT_VERSION="2.4.0"
LIT_HTML_VERSION="1.4.1"
ESBUILD_VERSION="0.28.2"

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$REPO_ROOT/custom_components/aquable/frontend/lit-element.js"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cd "$WORK"

npm init -y >/dev/null
npm install --no-audit --no-fund --silent \
  "lit-element@$LIT_ELEMENT_VERSION" \
  "lit-html@$LIT_HTML_VERSION" \
  "esbuild@$ESBUILD_VERSION"

echo 'export { LitElement, html, css } from "lit-element";' > entry.js

npx esbuild entry.js \
  --bundle --format=esm --minify --legal-comments=inline \
  --banner:js="// Vendored lit-element $LIT_ELEMENT_VERSION + lit-html $LIT_HTML_VERSION (BSD-3-Clause), bundled with esbuild.
// Served locally so the cards work without access to a public CDN.
// Regenerate with scripts/bundle-lit.sh - do not edit by hand." \
  --outfile="$OUT"

echo "Wrote $OUT"
