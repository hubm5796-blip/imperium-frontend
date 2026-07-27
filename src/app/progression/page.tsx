import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import { PROGRESSION, ERAS, RANK_COUNT } from '@/lib/gamedata';
import Styles from '@/components/Styles';

export const metadata: Metadata = {
  title: 'Progression — Ranks, Tiers & Prestige',
  description:
    'The full Imperium progression ladder: ten ranks from Plebeian to Imperator, each themed to a mining tier, plus a prestige system spanning eight historical eras. Zero pay-to-win.',
  alternates: { canonical: '/progression' },
};

export default function ProgressionPage() {
  return (
    <SiteLayout>
      <Styles css={`

        .page-head {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 2.5rem;
        }
        .page-title {
          font-size: clamp(2.25rem, 6vw, 3.5rem);
          font-weight: 900;
          margin-bottom: 1rem;
        }
        .page-lead {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.75;
        }
        .tiers {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 2.5rem;
        }
        .tier-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 1rem;
          border-radius: 999px;
          border: 1px solid;
          background: rgba(255, 255, 255, 0.02);
          font-size: 0.85rem;
          font-weight: 600;
        }
        .tier-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }
        .rank-section {
          margin-bottom: 4rem;
        }
        .rank-roman {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 1.15rem;
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
        }
        .rank-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.3rem 0.8rem;
          border-radius: 999px;
          border: 1px solid;
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          white-space: nowrap;
          line-height: 1.4;
        }
        .rank-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .rank-title {
          font-weight: 600;
        }
        .rank-focus {
          color: var(--text-muted);
          font-size: 0.85rem;
          font-family: var(--font-mono);
        }
        .rank-hours {
          font-family: var(--font-mono);
          color: var(--imperium-gold-light);
        }
        .block-head {
          display: block;
          max-width: 640px;
          margin: 0 auto 2.5rem;
          text-align: center;
        }
        .block-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 900;
          margin-bottom: 1rem;
        }
        .block-lead {
          color: var(--text-muted);
          font-size: 1.05rem;
          line-height: 1.75;
        }
        .eras {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
          margin-bottom: 3rem;
        }
        .era {
          position: relative;
        }
        .era-index {
          font-size: 0.75rem;
          color: var(--imperium-gold);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
        }
        .era-name {
          font-size: 1.25rem;
          margin-bottom: 0.35rem;
        }
        .era-year {
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-size: 0.9rem;
        }
        .note {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          padding: 2.25rem;
        }
        .note p {
          color: var(--text-muted);
          max-width: 560px;
        }
        .note-cta {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }
      
`} />
      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Progression</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Climb from <span className="text-gradient-gold">Plebeian to Imperator</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Ten ranks, from Plebeian to Imperator — each themed to a mining tier, from stone to
            netherite. Then prestige into eight eras of history. Every step is earned — never bought.
          </p>
        </Reveal>
      </section>

      {/* Endpoints legend */}
      <Reveal>
        <section className="tiers">
          <div
            className="tier-chip"
            style={{ borderColor: PROGRESSION[0].color }}
          >
            <span className="tier-dot" style={{ background: PROGRESSION[0].color }} />
            Start · Rank {PROGRESSION[0].roman}
          </div>
          <div
            className="tier-chip"
            style={{ borderColor: PROGRESSION[0].color }}
          >
            <span className="tier-dot" style={{ background: '#9aa0a6' }} />
            {RANK_COUNT} Ranks (I–X)
          </div>
          <div
            className="tier-chip"
            style={{ borderColor: PROGRESSION[RANK_COUNT - 1].color }}
          >
            <span className="tier-dot" style={{ background: PROGRESSION[RANK_COUNT - 1].color }} />
            Endgame · Rank {PROGRESSION[RANK_COUNT - 1].roman}
          </div>
        </section>
      </Reveal>

      {/* Rank table */}
      <Reveal>
        <section className="rank-section">
          <div className="table-wrap">
            <table className="table-roman">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Unlock Cost</th>
                  <th style={{ textAlign: 'right' }}>Multiplier</th>
                </tr>
              </thead>
              <tbody>
                {PROGRESSION.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <span className="rank-roman">
                        <span style={{ color: r.color }}>{r.roman}</span>
                        <span
                          className="rank-badge"
                          style={{ borderColor: r.color, color: r.color }}
                        >
                          <span className="rank-badge-dot" style={{ background: r.color }} />
                          Rank {r.roman}
                        </span>
                      </span>
                    </td>
                    <td className="rank-focus">
                      {r.cost > 0 ? `${r.cost.toLocaleString('en-US')} Denarius` : 'Starting rank'}
                    </td>
                    <td style={{ textAlign: 'right' }} className="rank-hours">
                      ×{r.multiplier.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Reveal>

      {/* Prestige / eras */}
      <section className="prestige">
        <Reveal className="block-head">
          <span className="eyebrow">Prestige</span>
          <h2 className="block-title">Then travel through history</h2>
          <p className="block-lead">
            Once you reach Emperor, prestige to restart the climb through a new historical era. Your
            cosmetics carry forward forever — a permanent record of every empire you built.
          </p>
        </Reveal>
        <div className="eras">
          {ERAS.map((era, i) => (
            <Reveal key={era.name} delay={(i % 4) * 70}>
              <article className="card card-hover era">
                <div className="era-index">Prestige {era.id + 1}</div>
                <h3 className="era-name">{era.name}</h3>
                <div className="era-year">{era.year}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Note + CTA */}
      <Reveal>
        <section className="note card">
          <p>
            <strong>Note:</strong> Estimated grind times are approximate and will be tuned with
            player feedback during launch. Nothing in the store affects rank progression speed.
          </p>
          <div className="note-cta">
            <Link href="/economy" className="btn btn-outline">
              How the economy works
            </Link>
            <a
              href="https://discord.gg/9qdP3Uqx3q"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Join the Beta
            </a>
          </div>
        </section>
      </Reveal>

      
    </SiteLayout>
  );
}