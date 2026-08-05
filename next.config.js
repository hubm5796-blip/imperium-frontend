/** @type {import("next").NextConfig} */
const ContentSecurityPolicy = [
  "default-src 'self'",
  // Next.js injects inline style tags, so 'unsafe-inline' is required for styles.
  // Google Translate widget needs its scripts/styles/images from translate.google.com.
  "script-src 'self' 'unsafe-inline' https://translate.google.com https://translate.googleapis.com",
  "style-src 'self' 'unsafe-inline' https: https://translate.googleapis.com",
  "img-src 'self' data: https: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://api.imperiummc.net https://discord.com https://cdn.discordapp.com https://mc-heads.net https://translate.google.com https://translate.googleapis.com",
  "frame-ancestors 'none'",
  "form-action 'self' https://discord.com",
  "base-uri 'self'",
  "object-src 'none'",
].join('; ');

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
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
        // Self-hosted fonts — immutable (content-addressed by filename), cache aggressively
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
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
