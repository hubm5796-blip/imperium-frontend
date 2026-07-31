import type { Metadata } from 'next';
import NewsClient from './NewsClient';

export const metadata: Metadata = {
  title: 'News — Dispatches from Rome',
  description:
    'The latest Imperium news and announcements: launch milestones, beta windows, patch notes, community spotlights, and the development blog from the Rome-themed OP prison server.',
  alternates: { canonical: '/news' },
};

export default function NewsPage() {
  return <NewsClient />;
}
