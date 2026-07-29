'use client';

import { useMemo, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, CurrencyGlyph, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { formatAmount } from '@/lib/api';

type Category = 'denarius' | 'blocks' | 'prestige' | 'playtime';

interface LeaderRow {
  rank: number;
  name: string;
  value: number;
  display: string;
}

const CATEGORIES: { key: Category; label: string; icon: IconName; currency?: 'denarius'; valueHeader: string }[] = [
  { key: 'denarius', label: 'Denarius', icon: 'coins', currency: 'denarius', valueHeader: 'Balance' },
  { key: 'blocks', label: 'Blocks Mined', icon: 'pickaxe', valueHeader: 'Blocks' },
  { key: 'prestige', label: 'Prestige', icon: 'star', valueHeader: 'Prestige' },
  { key: 'playtime', label: 'Playtime', icon: 'clock', valueHeader: 'Hours' },
];

// Generate deterministic demo leaderboards so the page is populated.
function buildBoard(cat: Category): LeaderRow[] {
  const names = [
    'CaesarAugustus', 'MarcusAurelius', 'TrajanOptimus', 'Hadrianus', 'ScipioAfricanus',
    'CiceroOrator', 'PompeiusMagnus', 'AugustusPrimus', 'TiberiusClaudius', 'NervaTrajan',
    'VespasianFlavius', 'AntoninusPius', 'LuciusVerus', 'CommodusAntoninus', 'SeptimiusSeverus',
    'CaracallaSeverus', 'DiocletianMax', 'ConstantineGr8', 'ValentinianI', 'TheodosiusI',
    'JustinianGr8', 'Belisarius', 'NarsesGeneral', 'HeracliusEmp', 'LeoIIItheIsaurian',
  ];
  const base: Record<Category, number> = {
    denarius: 48200000,
    blocks: 184000000,
    prestige: 25,
    playtime: 4200,
  };
  return names.map((name, i) => {
    const factor = 1 - i * 0.04 - (i % 3) * 0.01;
    const raw = Math.max(0, Math.round(base[cat] * factor));
    let display: string;
    if (cat === 'prestige') {
      display = String(raw);
    } else if (cat === 'playtime') {
      display = `${formatAmount(raw)}h`;
    } else {
      display = formatAmount(raw);
    }
    return { rank: i + 1, name, value: raw, display };
  });
}

// The current player's demo position per category.
const MY_POSITION: Record<Category, number> = {
  denarius: 7,
  blocks: 12,
  prestige: 5,
  playtime: 18,
};

const MY_NAME = 'AugustusPrimus';
const PAGE_SIZE = 20;

export default function LeaderboardsPage() {
  return (
    <DashboardShell>
      <Leaderboards />
    </DashboardShell>
  );
}

function Leaderboards() {
  const { user } = useAuth();
  const me = user?.minecraft?.username ?? user?.discord.username ?? MY_NAME;
  const [category, setCategory] = useState<Category>('denarius');
  const [page, setPage] = useState(0);

  const board = useMemo(() => buildBoard(category), [category]);
  const cat = CATEGORIES.find((c) => c.key === category)!;
  const myRank = MY_POSITION[category];

  const pageCount = Math.ceil(board.length / PAGE_SIZE);
  const pageRows = board.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);
  const myRow = board[myRank - 1];

  return (
    <div className="leaderboards">
      <header className="page-header">
        <h1>Leaderboards</h1>
        <p>Where you stand against the rest of the empire — top {board.length} per category.</p>
      </header>

      {/* Category tabs */}
      <div className="tabs" role="tablist" aria-label="Leaderboard category">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={category === c.key}
            className={`tab ${category === c.key ? 'active' : ''}`}
            onClick={() => {
              setCategory(c.key);
              setPage(0);
            }}
          >
            <span aria-hidden className="tab-icon">
              {c.currency ? <CurrencyGlyph currency={c.currency} size={15} /> : <Icon name={c.icon} size={15} />}
            </span>
            {c.label}
          </button>
        ))}
      </div>

      {/* My rank highlight */}
      <div className="card my-rank">
        <div className="my-rank-left">
          <div className="my-rank-num">#{myRank}</div>
          <div className="my-rank-meta">
            <div className="my-rank-name">{me}</div>
            <div className="my-rank-sub">Your position · {cat.label}</div>
          </div>
        </div>
        <div className="my-rank-value">
          {myRow?.display ?? '—'}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrap">
        <table className="table-roman">
          <thead>
            <tr>
              <th style={{ width: 70 }}>Rank</th>
              <th>Player</th>
              <th style={{ textAlign: 'right' }}>{cat.valueHeader}</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((row) => {
              const isMe = row.name.toLowerCase() === me.toLowerCase() || row.name === MY_NAME;
              return (
                <tr key={row.rank} className={isMe ? 'is-me' : ''}>
                  <td className={`rank-cell ${row.rank <= 3 ? `podium-${row.rank}` : ''}`}>
                    {row.rank <= 3 ? (
                      <span className="medal">{row.rank}</span>
                    ) : (
                      row.rank
                    )}
                  </td>
                  <td className="name-cell">
                    {row.name}
                    {isMe && <span className="me-tag">You</span>}
                  </td>
                  <td style={{ textAlign: 'right' }} className="value-cell">
                    {row.display}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pageCount > 1 && (
        <div className="pager">
          <button
            className="btn btn-outline btn-sm"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            ← Prev
          </button>
          <span className="pager-info">
            Page {page + 1} of {pageCount}
          </span>
          <button
            className="btn btn-outline btn-sm"
            disabled={page >= pageCount - 1}
            onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
          >
            Next →
          </button>
        </div>
      )}

      <style jsx>{`
        .page-header {
          margin-bottom: 1.5rem;
        }
        .page-header h1 {
          font-size: clamp(1.6rem, 4vw, 2rem);
          font-weight: 900;
        }
        .page-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .tabs {
          display: flex;
          gap: 0.35rem;
          flex-wrap: wrap;
          margin-bottom: 1.25rem;
        }
        .tab {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.95rem;
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          background: transparent;
          color: var(--text-muted);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition);
        }
        .tab:hover {
          color: var(--text);
          background: rgba(212, 175, 55, 0.06);
        }
        .tab.active {
          color: #1a1208;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          border-color: var(--imperium-gold);
        }

        .my-rank {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.4rem 1.6rem;
          margin-bottom: 1.25rem;
          background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), transparent 70%);
          border-color: var(--border-strong);
        }
        .my-rank-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .my-rank-num {
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 900;
          color: var(--imperium-gold);
          line-height: 1;
        }
        .my-rank-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text);
        }
        .my-rank-sub {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .my-rank-value {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--imperium-gold-light);
        }

        .rank-cell { font-family: var(--font-mono); color: var(--text-muted); }
        .medal { font-weight: 700; }
        .name-cell { font-weight: 600; color: var(--text); }
        .value-cell { font-family: var(--font-mono); font-weight: 700; color: var(--imperium-gold-light); }
        .is-me {
          background: rgba(212, 175, 55, 0.1) !important;
        }
        .me-tag {
          margin-left: 0.5rem;
          font-size: 0.7rem;
          font-weight: 700;
          color: var(--imperium-gold);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .pager {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.25rem;
        }
        .pager-info {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
      `}</style>
    </div>
  );
}
