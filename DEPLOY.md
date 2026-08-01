# Cloudflare Deployment Guide

## How it works

The frontend deploys to **Cloudflare Workers** using the `@opennextjs/cloudflare`
adapter (the official 2026 replacement for the deprecated `@cloudflare/next-on-pages`).
All API routes use `runtime = 'edge'` and the JWT uses the Web Crypto API.

## Cloudflare Dashboard Settings

Set these in your Workers/Pages project → Settings → Build:

| Setting | Value |
|---------|-------|
| Build command | `npm run build:pages` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| Production branch | `main` |

## Environment Variables

Set these in Settings → Environment Variables (both Production and Preview):

| Variable | Description | Example |
|----------|-------------|---------|
| `BACKEND_URL` | Backend API URL | `https://api.imperiummc.net` |
| `BOT_API_TOKEN` | Shared HMAC token (must match backend) | (secret) |
| `DISCORD_CLIENT_SECRET` | Discord OAuth2 client secret | (secret) |
| `DISCORD_REDIRECT_URI` | OAuth callback URL | `https://imperiummc.net/api/auth/callback` |
| `JWT_SECRET` | 32+ char hex secret (must match backend) | (secret) |
| `NEXT_PUBLIC_SITE_URL` | Public site URL | `https://imperiummc.net` |
| `NEXT_PUBLIC_DISCORD_CLIENT_ID` | Discord OAuth2 client ID | `1520285608906330293` |

## Local Development

```bash
npm run dev          # Next.js dev server on localhost:3000
npm run build        # Standard Next.js build
npm run typecheck    # TypeScript check
```

## Build & Deploy

```bash
npm run build:pages  # Build with OpenNext → .open-next/worker.js
npm run preview      # Build + run locally via wrangler dev
npm run deploy       # Build + deploy to Cloudflare
```

## Windows Note

OpenNext works on Windows but recommends WSL for best results. If you
encounter build issues locally, use:
```bash
wsl npm run build:pages
```
