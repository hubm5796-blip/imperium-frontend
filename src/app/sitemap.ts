import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/api';

const siteUrl = SITE_URL || 'https://imperiummc.net';

const PUBLIC_ROUTES: {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
}[] = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/features', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/why', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/progression', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/prestige-guide', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/economy', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/marketplace', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/cosmetics', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/leaderboards', priority: 0.7, changeFrequency: 'daily' },
  { path: '/stats', priority: 0.7, changeFrequency: 'daily' },
  { path: '/community', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/blog/how-to-start', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/news', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/roadmap', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  // Wiki — the public player manual, index plus 12 articles
  { path: '/wiki', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/wiki/mining', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/enchants', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/ranks', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/economy', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/crates', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/pvp', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/legions', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/voting', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/cosmetics', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/bedrock', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/wiki/commands', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/support', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/support/tickets', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store', priority: 0.6, changeFrequency: 'monthly' },
  // SEO landing pages for keyword targeting
  { path: '/op-prison-server', priority: 0.9, changeFrequency: 'weekly' },
  // Store tier detail pages — each is a static, indexable product page
  { path: '/store/peregrinus', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/plebeian', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/libertus', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/eques', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/patrician', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/consul', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store/imperator', priority: 0.5, changeFrequency: 'monthly' },
  // Legal pages — included so search engines and PayNow's review team can find them
  { path: '/legal/terms', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/legal/privacy', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/legal/eula', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/legal/refunds', priority: 0.4, changeFrequency: 'monthly' },
  { path: '/legal/cookies', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/legal/copyright', priority: 0.3, changeFrequency: 'monthly' },
  { path: '/legal/paynow', priority: 0.4, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Fixed date per deploy — Google ignores lastModified when it detects every URL reporting
  // "now" on every fetch. A stable date tied to the actual deploy is more useful to crawlers
  // and tells them when the content genuinely changed.
  const lastModified = new Date('2026-08-04');
  return PUBLIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
