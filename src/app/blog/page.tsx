import type { Metadata } from 'next';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
  title: 'Blog — Development Diary from Rome',
  description:
    'The Imperium MC development blog: design deep-dives, economy philosophy, feature spotlights, patch notes, and behind-the-scenes looks at the Rome-themed OP prison Minecraft server.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return <BlogClient />;
}
