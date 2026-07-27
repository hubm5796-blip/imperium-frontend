import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'News',
  description:
    'The latest Imperium news and announcements: launch milestones, beta windows, events, and patch notes from the Rome-themed OP prison server.',
  alternates: { canonical: '/news' },
};

export default function NewsPage() {
  return (
    <RomanPage
      eyebrow="News"
      title="Dispatches from"
      titleAccent="Rome"
      lead="Launch milestones, beta openings, community events, and patch notes. The newsroom tracks everything happening across the empire."
    >
      <section className="card news-card">
        <span className="chip">Latest</span>
        <h2>Headlines arrive with the launch</h2>
        <p>
          News posts will be published here as we approach and pass the 2026 launch. In the meantime,
          the freshest updates live in our Discord — come help shape what we report on.
        </p>
        <Link href="/blog" className="btn btn-outline">
          Read the dev blog
        </Link>
      </section>
      <style>{`
        .news-card { padding: clamp(2rem, 5vw, 3rem); display: flex; flex-direction: column; gap: 0.85rem; align-items: flex-start; }
        .news-card h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); }
        .news-card p { color: var(--text-muted); line-height: 1.75; max-width: 620px; }
      `}</style>
    </RomanPage>
  );
}
