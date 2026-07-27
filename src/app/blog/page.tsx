import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Dev Blog',
  description:
    'The official Imperium dev blog: development updates, design notes, and lore drops as we build the Rome-themed OP prison server toward its 2026 launch.',
  alternates: { canonical: '/blog' },
};

const POSTS = [
  {
    tag: 'Devlog',
    date: 'Coming soon',
    title: 'Forging the Empire — Our Vision',
    desc: 'Why we are building a grind-first, zero-pay-to-win Rome-themed prison server, and what makes Imperium different.',
  },
  {
    tag: 'Design',
    date: 'Coming soon',
    title: 'Designing the Ten-Rank Ladder',
    desc: 'How we themed each rank — Plebeian to Imperator — to a Minecraft mining tier, from stone to netherite.',
  },
  {
    tag: 'Economy',
    date: 'Coming soon',
    title: 'A Player-Run Marketplace',
    desc: 'The four Imperial currencies and why every price in the empire is set by players, not the store.',
  },
  {
    tag: 'Lore',
    date: 'Coming soon',
    title: 'Eight Eras of History',
    desc: 'A look at the prestige system and the historical eras your cosmetics will travel through.',
  },
];

export default function BlogPage() {
  return (
    <RomanPage
      eyebrow="Dev Blog"
      title="Chronicles of the"
      titleAccent="Empire"
      lead="Development updates, design deep-dives, and lore drops from the team forging Imperium. New dispatches arrive as we march toward launch."
    >
      <Reveal>
        <div className="post-list">
          {POSTS.map((post) => (
            <article key={post.title} className="card card-hover post">
              <div className="post-meta">
                <span className="chip">{post.tag}</span>
                <span className="post-date">{post.date}</span>
              </div>
              <h2 className="post-title">{post.title}</h2>
              <p className="post-desc">{post.desc}</p>
              <Link href="/blog" className="post-link" aria-disabled>
                Read more →
              </Link>
            </article>
          ))}
        </div>
      </Reveal>
      <style>{`
        .post-list { display: flex; flex-direction: column; gap: 1.25rem; }
        .post { padding: 1.75rem; display: flex; flex-direction: column; gap: 0.6rem; }
        .post-meta { display: flex; align-items: center; gap: 0.75rem; }
        .post-date { color: var(--text-dim); font-size: 0.8rem; font-family: var(--font-mono); }
        .post-title { font-size: 1.35rem; }
        .post-desc { color: var(--text-muted); font-size: 0.95rem; line-height: 1.7; }
        .post-link { color: var(--imperium-gold); font-size: 0.9rem; font-weight: 600; margin-top: 0.25rem; opacity: 0.7; }
      `}</style>
    </RomanPage>
  );
}
