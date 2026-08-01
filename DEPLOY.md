# Cloudflare Pages Deployment

## How it works

The frontend deploys to **Cloudflare Pages** using the `@cloudflare/next-on-pages`
adapter. All API routes use `runtime = 'edge'` and the JWT uses the Web Crypto
API, so everything runs on Cloudflare's edge network.

## Cloudflare Dashboard Settings

Set these in your Pages project → Settings → Build & Deploy:

| Setting | Value |
|---------|-------|
| Framework preset | Next.js |
| Build command | `npm run build:pages` |
| Build output directory | `.vercel/output/static` |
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

## Local Pages Preview

The `build:pages` command may fail on Windows because `next-on-pages` spawns
`npx vercel build` via Node's `child_process.spawn`, which doesn't resolve
`npx.cmd` on Windows. This is a known Windows limitation — the build works
correctly on Cloudflare's Linux CI.

To preview locally on Windows, use WSL:
```bash
wsl npm run build:pages
wsl npx wrangler pages dev .vercel/output/static
```

Or just push to GitHub — Cloudflare's build will handle it automatically.
