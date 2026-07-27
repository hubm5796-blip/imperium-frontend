import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

const siteUrl = SITE_URL || 'https://imperiummc.net';

const DISALLOW = ['/dashboard/', '/account/', '/login', '/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      // Invite answer-engine / AI crawlers onto public content.
      {
        userAgent: ['GPTBot', 'Claude-Web', 'Googlebot', 'Bingbot', 'PerplexityBot'],
        allow: '/',
        disallow: DISALLOW,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
