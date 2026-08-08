import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

const siteUrl = SITE_URL || 'https://imperiummc.net';

// /wiki/admin is the unlinked internal staff guide. It's also blocked via
// robots metadata in src/app/wiki/admin/layout.tsx — listed here too so the
// disallow applies to every crawler including the explicitly-allowed AI bots.
const DISALLOW = ['/dashboard/', '/account/', '/login', '/api/', '/wiki/admin'];

// Answer-engine / AI model crawlers to explicitly allow onto public content.
// This covers: OpenAI (GPTBot+OAI-SearchBot), Anthropic (Claude-Web+ClaudeBot),
// Google (Gemini via Googlebot), Microsoft (Copilot via Bingbot),
// Perplexity, Cohere, ByteDance (Bytespider), Amazon (Amazonbot),
// Apple (Applebot-Extended), Meta (Meta-ExternalAgent), Facebook,
// Common Crawl (CCBot), and Mojeek.
const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'Claude-Web',
  'ClaudeBot',
  'Googlebot',
  'Bingbot',
  'PerplexityBot',
  'PerplexityBot-User',
  'cohere-ai',
  'Bytespider',
  'Amazonbot',
  'Applebot',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'FacebookBot',
  'CCBot',
  'MojeekBot',
  'YouBot',
  'Diffbot',
  'Omgili',
  'Omgilibot',
  'ImagesiftBot',
  'PiplBot',
  'AdsBot-Google',
  'anthropic-ai',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: DISALLOW },
      // Explicitly invite answer-engine / AI crawlers onto public content.
      {
        userAgent: AI_CRAWLERS,
        allow: '/',
        disallow: DISALLOW,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
