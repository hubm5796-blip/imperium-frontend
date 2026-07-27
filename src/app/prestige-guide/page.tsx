import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';
import Reveal from '@/components/Reveal';
import { ERAS } from '@/lib/gamedata';

export const metadata: Metadata = {
  title: 'Prestige Guide',
  description:
    'The Imperium prestige guide: reach Imperator, then reset to climb again through eight historical eras. Your cosmetics carry forward forever.',
  alternates: { canonical: '/prestige-guide' },
};

export default function PrestigeGuidePage() {
  return (
    <RomanPage
      eyebrow="Prestige Guide"
      title="Beyond"
      titleAccent="Imperator"
      lead="Prestige is the long game. After reaching the final rank, reset the climb through a new historical era — and keep your hard-earned cosmetics forever."
    >
      <Reveal>
        <div className="era-list">
          {ERAS.map((era) => (
            <article key={era.id} className="card card-hover era">
              <div className="era-index">Prestige {era.id + 1}</div>
              <h3 className="era-name">{era.name}</h3>
              <div className="era-year">{era.year}</div>
            </article>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="pg-cta">
          <Link href="/progression" className="btn btn-outline">
            See the rank ladder
          </Link>
        </div>
      </Reveal>
      <style>{`
        .era-list { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
        .era { padding: 1.5rem; }
        .era-index { font-size: 0.75rem; color: var(--imperium-gold); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem; }
        .era-name { font-size: 1.2rem; margin-bottom: 0.3rem; }
        .era-year { color: var(--text-muted); font-family: var(--font-mono); font-size: 0.88rem; }
        .pg-cta { text-align: center; }
      `}</style>
    </RomanPage>
  );
}
