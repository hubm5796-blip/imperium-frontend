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
  { path: '/progression', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/economy', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/leaderboards', priority: 0.7, changeFrequency: 'daily' },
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
