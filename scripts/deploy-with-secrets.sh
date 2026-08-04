#!/bin/bash
# Deploy script for Cloudflare Workers Builds.
# Uploads runtime secrets (from build-time env vars) then deploys the Worker.
# Workers Builds deploys via versions, which don't inherit dashboard secrets —
# this script explicitly puts them so the Worker runtime can see them.
set -e

# Upload secrets from the build environment (these are set as Build Variables
# in the Cloudflare dashboard and ARE available at build time, unlike runtime
# secrets which don't reach version deploys).
if [ -n "$JWT_SECRET" ]; then
  echo "Uploading JWT_SECRET..."
  echo "$JWT_SECRET" | npx wrangler secret put JWT_SECRET 2>/dev/null || true
fi
if [ -n "$BOT_API_TOKEN" ]; then
  echo "Uploading BOT_API_TOKEN..."
  echo "$BOT_API_TOKEN" | npx wrangler secret put BOT_API_TOKEN 2>/dev/null || true
fi

# Deploy the Worker
npx wrangler deploy
