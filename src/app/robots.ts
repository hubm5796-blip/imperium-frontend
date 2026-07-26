import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

const siteUrl = SITE_URL || 'https://imperiummc.net';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard/', '/account/', '/staff/', '/admin/', '/login', '/register', '/api/'],
      },
      // Explicitly invite AI/answer-engine crawlers onto public content.
      {
        userAgent: ['GPTBot', 'Claude-Web', 'Googlebot', 'Bingbot', 'Gemini', 'PerplexityBot'],
        allow: '/',
        disallow: ['/dashboard/', '/account/', '/staff/', '/admin/', '/login', '/register', '/api/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
