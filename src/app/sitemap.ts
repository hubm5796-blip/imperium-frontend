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
  { path: '/news', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/roadmap', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/support/tickets', priority: 0.5, changeFrequency: 'monthly' },
  { path: '/store', priority: 0.6, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PUBLIC_ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
