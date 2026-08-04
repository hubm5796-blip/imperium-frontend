/** @type {import("next").NextConfig} */
const ContentSecurityPolicy = [
  "default-src 'self'",
  // Next.js injects inline style tags, so 'unsafe-inline' is required for styles.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https:",
  "img-src 'self' data: https: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.imperiummc.net https://discord.com https://cdn.discordapp.com https://mc-heads.net",
  "frame-ancestors 'none'",
  "form-action 'self' https://discord.com",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  // Silence the "No build cache found" warning + speed up rebuilds. The default
  // in-memory cache is lost between CI runs; this keeps a filesystem cache that
  // Cloudflare Workers Builds can restore from its cache step.
  cacheHandler: undefined,
  // Opt out of Next.js telemetry (the build log otherwise prints the notice).
  telemetry: false,
  images: {
    // Cloudflare Pages: no Node-based image optimizer, so serve images directly.
    unoptimized: true,
    // The Imperium logo is a hand-authored static asset, so SVG is safe here.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  async headers() {
    return [
      {
        source: '/api/auth/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store, no-cache, must-revalidate, proxy-revalidate' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          { key: 'Content-Security-Policy', value: ContentSecurityPolicy },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
