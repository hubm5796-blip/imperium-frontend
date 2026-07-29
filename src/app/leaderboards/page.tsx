import type { Metadata } from 'next';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Leaderboards',
  description:
    'The champions of Imperium. Top players by rank, wealth, and PvP skill. Updated as the empire grows.',
  alternates: { canonical: '/leaderboards' },
};

interface Row {
  rank: number;
  name: string;
  value: string;
  sub: string;
}

const TOP_RANKS: Row[] = [
  { rank: 1, name: 'Maximus_Aurelius', value: 'Imperator X', sub: 'Prestige 3 · Late Empire' },
  { rank: 2, name: 'Octavia_Gracchi', value: 'Senator IX', sub: 'Prestige 2 · Imperial Era' },
  { rank: 3, name: 'Cassius_Legio', value: 'Proconsul VIII', sub: 'Prestige 2 · Late Republic' },
  { rank: 4, name: 'Livia_Praetoria', value: 'Senator IX', sub: 'Prestige 1 · Middle Republic' },
  { rank: 5, name: 'Brutus_Antony', value: 'Proconsul VIII', sub: 'Prestige 1 · Early Republic' },
  { rank: 6, name: 'Aurelia_Vesta', value: 'Consul VII', sub: 'Prestige 1 · Imperial Era' },
  { rank: 7, name: 'Tiberius_Decius', value: 'Proconsul VIII', sub: 'Prestige 1 · Late Republic' },
  { rank: 8, name: 'Cornelia_Pax', value: 'Consul VII', sub: 'Prestige 1 · Renaissance' },
];

const TOP_WEALTH: Row[] = [
  { rank: 1, name: 'Maximus_Aurelius', value: '4.2M', sub: 'Aureus · Denarius combined' },
  { rank: 2, name: 'Lucius_Tradebaron', value: '3.8M', sub: 'Merchant empire' },
  { rank: 3, name: 'Octavia_Gracchi', value: '2.9M', sub: 'Senate holdings' },
  { rank: 4, name: 'Servilia_Cato', value: '2.4M', sub: 'Gladiator earnings' },
  { rank: 5, name: 'Flavius_Mint', value: '2.1M', sub: 'Market arbitrage' },
];

const TOP_PVP: Row[] = [
  { rank: 1, name: 'Cassius_Legio', value: '12.84 K/D', sub: '1,420 kills · 110 deaths' },
  { rank: 2, name: 'Brutus_Antony', value: '9.21 K/D', sub: '980 kills · 106 deaths' },
  { rank: 3, name: 'Valeria_Spartacus', value: '8.55 K/D', sub: '770 kills · 90 deaths' },
  { rank: 4, name: 'Decimus_Arena', value: '7.40 K/D', sub: '666 kills · 90 deaths' },
  { rank: 5, name: 'Severus_Gladius', value: '6.92 K/D', sub: '595 kills · 86 deaths' },
];

function LeaderboardTable({ rows, valueHeader }: { rows: Row[]; valueHeader: string }) {
  return (
    <div className="table-wrap">
      <table className="table-roman">
        <thead>
          <tr>
            <th style={{ width: 70 }}>#</th>
            <th>Champion</th>
            <th style={{ textAlign: 'right' }}>{valueHeader}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.rank + row.name}>
              <td>
                <span
                  className={`lb-rank ${
                    row.rank === 1 ? 'g1' : row.rank === 2 ? 'g2' : row.rank === 3 ? 'g3' : ''
                  }`}
                >
                  {row.rank}
                </span>
              </td>
              <td>
                <div className="lb-name">{row.name}</div>
                <div className="lb-sub">{row.sub}</div>
              </td>
              <td style={{ textAlign: 'right' }} className="lb-value">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LeaderboardsPage() {
  const podium = TOP_RANKS.slice(0, 3);

  return (
    <SiteLayout>
      <Styles css={`

        .page-head {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 3rem;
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
        .podium {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          align-items: end;
          margin-bottom: 4rem;
        }
        .podium-card {
          background: var(--bg-card);
          backdrop-filter: blur(14px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.75rem 1rem;
          text-align: center;
          transition: var(--transition);
        }
        .podium-card:hover {
          border-color: var(--border-strong);
          transform: translateY(-6px);
        }
        .podium-card.first {
          border-color: var(--border-strong);
          padding-block: 2.5rem 2rem;
          box-shadow: 0 0 40px -10px rgba(212, 175, 55, 0.3);
        }
        .podium-place {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }
        .podium-card.first .podium-place {
          font-size: 2.25rem;
        }
        .podium-avatar img {
          width: 64px;
          height: 64px;
          border-radius: var(--radius-md);
          border: 2px solid var(--border-strong);
        }
        .podium-card.first .podium-avatar img {
          width: 84px;
          height: 84px;
        }
        .podium-avatar {
          margin-bottom: 0.75rem;
        }
        .podium-name {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--imperium-gold);
          font-size: 1rem;
          margin-bottom: 0.35rem;
          word-break: break-all;
        }
        .podium-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 0.25rem;
        }
        .podium-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .boards {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .board-head {
          display: block;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .board-head:first-of-type {
          margin-top: 0;
        }
        .board-title {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .lb-rank {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.85rem;
          background: rgba(212, 175, 55, 0.08);
          color: var(--text-muted);
        }
        .lb-rank.g1 {
          background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold-dark));
          color: #1a1208;
        }
        .lb-rank.g2 {
          background: linear-gradient(135deg, #d8d8d8, #8a8a8a);
          color: #1a1208;
        }
        .lb-rank.g3 {
          background: linear-gradient(135deg, #cd9b6a, #8a5a32);
          color: #1a1208;
        }
        .lb-name {
          font-weight: 600;
          color: var(--text);
        }
        .lb-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .lb-value {
          font-family: var(--font-mono);
          font-weight: 700;
          color: var(--imperium-gold-light);
          white-space: nowrap;
        }
        .disclaimer {
          text-align: center;
          color: var(--text-dim);
          font-size: 0.85rem;
          margin-top: 2.5rem;
        }
        @media (max-width: 640px) {
          .podium {
            grid-template-columns: 1fr;
          }
          .podium-card.first {
            order: -1;
          }
        }
      
`} />
      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Leaderboards</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            The empire&apos;s <span className="text-gradient-gold">greatest</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Where legends are ranked. These standings are a preview — full live leaderboards go live
            with the server.
          </p>
        </Reveal>
      </section>

      {/* Podium */}
      <section className="podium">
        {[1, 0, 2].map((idx, i) => {
          const p = podium[idx];
          const place = idx + 1;
          return (
            <Reveal key={p.name} delay={i * 100}>
              <div className={`podium-card ${place === 1 ? 'first' : ''}`}>
                <div className="podium-place" aria-hidden>
                  {place === 1 ? <Icon name="crown" size={22} /> : place}
                </div>
                <div className="podium-avatar" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://mc-heads.net/avatar/${p.name}/64`} alt="" />
                </div>
                <div className="podium-name">{p.name}</div>
                <div className="podium-value">{p.value}</div>
                <div className="podium-sub">{p.sub}</div>
              </div>
            </Reveal>
          );
        })}
      </section>

      {/* Tables */}
      <section className="boards">
        <Reveal className="board-head">
          <span className="eyebrow">Rank ladder</span>
          <h2 className="board-title">Top progression</h2>
        </Reveal>
        <Reveal>
          <LeaderboardTable rows={TOP_RANKS} valueHeader="Rank" />
        </Reveal>

        <Reveal className="board-head">
          <span className="eyebrow">Wealth</span>
          <h2 className="board-title">Richest citizens</h2>
        </Reveal>
        <Reveal>
          <LeaderboardTable rows={TOP_WEALTH} valueHeader="Net worth" />
        </Reveal>

        <Reveal className="board-head">
          <span className="eyebrow">Combat</span>
          <h2 className="board-title">Arena champions</h2>
        </Reveal>
        <Reveal>
          <LeaderboardTable rows={TOP_PVP} valueHeader="K/D ratio" />
        </Reveal>
      </section>

      <Reveal>
        <p className="disclaimer">
          Standings are illustrative and will be replaced by live data when the server launches.
        </p>
      </Reveal>

      
    </SiteLayout>
  );
}