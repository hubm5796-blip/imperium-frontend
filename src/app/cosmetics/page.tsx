import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';
import Reveal from '@/components/Reveal';
import { COSMETICS } from '@/lib/gamedata';

export const metadata: Metadata = {
  title: 'Cosmetics',
  description:
    'The Imperium cosmetics showcase: crowns, laurels, cloaks, auras, and particle packs themed to every Roman era. Earned through play, never pay-to-win.',
  alternates: { canonical: '/cosmetics' },
};

export default function CosmeticsPage() {
  return (
    <RomanPage
      eyebrow="Cosmetics"
      title="Dress like an"
      titleAccent="Emperor"
      lead="A showcase of the visual flair coming to Imperium — all earned through play and prestige, never sold for power."
    >
      <Reveal>
        <div className="cos-grid">
          {COSMETICS.map((name) => (
            <article key={name} className="card card-hover cos-card">
              <div className="cos-icon" aria-hidden>
                👑
              </div>
              <h3 className="cos-name">{name}</h3>
              <span className="chip">Earnable</span>
            </article>
          ))}
        </div>
      </Reveal>
      <Reveal>
        <div className="cos-cta">
          <Link href="/store" className="btn btn-outline">
            See the store
          </Link>
        </div>
      </Reveal>
      <style>{`
        .cos-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
        .cos-card { padding: 1.5rem; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 0.6rem; }
        .cos-icon { font-size: 2.2rem; width: 60px; height: 60px; display: grid; place-items: center; border-radius: 50%; background: rgba(212,175,55,0.1); border: 1px solid var(--border); }
        .cos-name { font-size: 1.1rem; }
        .cos-cta { text-align: center; }
      `}</style>
    </RomanPage>
  );
}
