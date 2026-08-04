'use client';

import { useEffect, useState } from 'react';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { formatAmount } from '@/lib/api';

type Category = 'denarius' | 'blocks' | 'prestige' | 'playtime';

interface LeaderboardEntry {
  uuid: string;
  name?: string;
  value: number;
  secondary?: number;
}

interface CategoryMeta {
  key: Category;
  label: string;
  short: string;
  icon: IconName;
  valueHeader: string;
  fmt: (v: number) => string;
}

const CATEGORIES: CategoryMeta[] = [
  { key: 'denarius', label: 'Wealth', short: 'Denarius', icon: 'coins', valueHeader: 'Denarius', fmt: (v) => formatAmount(v) },
  { key: 'blocks', label: 'Mining', short: 'Blocks', icon: 'pickaxe', valueHeader: 'Blocks Mined', fmt: (v) => formatAmount(v) },
  { key: 'prestige', label: 'Prestige', short: 'Prestige', icon: 'star', valueHeader: 'Prestige Level', fmt: (v) => `Prestige ${v}` },
  { key: 'playtime', label: 'Playtime', short: 'Hours', icon: 'clock', valueHeader: 'Hours Played', fmt: (v) => `${formatAmount(Math.round(v / 3600))}h` },
];

const RANK_COLORS = [
  '#f5e1a4', '#f5e1a4', '#e8c563', '#e8c563', '#d4af37',
  '#d4af37', '#b8923d', '#b8923d', '#9a8030', '#9a8030',
];

export default function LeaderboardsPage() {
  return (
    <SiteLayout>
      <LeaderboardsContent />
    </SiteLayout>
  );
}

function LeaderboardsContent() {
  const [category, setCategory] = useState<Category>('denarius');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    fetch(`/api/leaderboards?type=${category}&limit=20`)
      .then((r) => { if (!r.ok) throw new Error('Failed'); return r.json(); })
      .then((data) => {
        setEntries(data.entries ?? []);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [category]);

  const meta = CATEGORIES.find((c) => c.key === category)!;

  return (
    <>
      <div className="lb-page">
        <Styles />
        <header className="lb-header">
          <span className="eyebrow">Hall of Legends</span>
          <h1>Leaderboards</h1>
          <p>The greatest citizens of the empire, ranked by their deeds.</p>
        </header>

        {/* Category tabs */}
        <div className="lb-tabs" role="tablist">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={category === c.key}
              className={`lb-tab ${category === c.key ? 'active' : ''}`}
              onClick={() => setCategory(c.key)}
            >
              <Icon name={c.icon} size={16} /> {c.label}
            </button>
          ))}
        </div>

        {/* Leaderboard table */}
        <div className="card lb-card">
          {loading ? (
            <div className="lb-loading">Loading standings...</div>
          ) : error ? (
            <div className="lb-loading">Failed to load. Try again shortly.</div>
          ) : entries.length === 0 ? (
            <div className="lb-loading">No data yet. Be the first to make your mark!</div>
          ) : (
            <div className="lb-list">
              {entries.map((entry, i) => {
                const color = RANK_COLORS[Math.min(i, RANK_COLORS.length - 1)];
                return (
                  <Reveal key={entry.uuid + i} className="lb-row" delay={Math.min(i * 30, 300)} style={{ ['--rank-color' as string]: color }}>
                    <span className="lb-rank-num" style={{ color }}>{i + 1}</span>
                    <span className="lb-player-name">{entry.name ?? entry.uuid.slice(0, 8)}</span>
                    <span className="lb-value">{meta.fmt(entry.value)}</span>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .lb-page { max-width: 860px; margin: 0 auto; padding: 2rem 1.5rem; }
        .lb-header { text-align: center; margin-bottom: 2rem; }
        .lb-header .eyebrow { color: var(--imperium-gold); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.1em; }
        .lb-header h1 { font-family: var(--font-display); font-size: clamp(2rem, 5vw, 2.8rem); font-weight: 900; margin: 0.3rem 0; }
        .lb-header p { color: var(--text-muted); }
        .lb-tabs { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-bottom: 1.5rem; }
        .lb-tab { display: inline-flex; align-items: center; gap: 0.4rem; padding: 0.6rem 1.2rem; border-radius: 999px; border: 1px solid var(--border); background: transparent; color: var(--text-muted); cursor: pointer; font-family: var(--font-display); font-size: 0.9rem; font-weight: 600; transition: all 0.2s; }
        .lb-tab:hover { border-color: var(--border-strong); color: var(--text); }
        .lb-tab.active { background: linear-gradient(135deg, rgba(212,175,55,0.15), rgba(212,175,55,0.05)); border-color: rgba(212,175,55,0.4); color: var(--imperium-gold); }
        .lb-card { padding: 1.5rem; }
        .lb-loading { text-align: center; padding: 3rem; color: var(--text-muted); }
        .lb-list { display: flex; flex-direction: column; gap: 0.5rem; }
        .lb-row { display: grid; grid-template-columns: 40px 1fr auto; align-items: center; gap: 1rem; padding: 0.7rem 1rem; border-radius: var(--radius-md); background: rgba(255,255,255,0.02); transition: background 0.2s; }
        .lb-row:hover { background: rgba(255,255,255,0.05); }
        .lb-rank-num { font-family: var(--font-display); font-size: 1.3rem; font-weight: 900; text-align: center; }
        .lb-player-name { font-weight: 600; color: var(--text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .lb-value { font-weight: 700; color: var(--imperium-gold); font-family: var(--font-mono); }
        @media (max-width: 600px) { .lb-row { grid-template-columns: 30px 1fr auto; gap: 0.5rem; padding: 0.5rem; } .lb-rank-num { font-size: 1rem; } }
      `}} />
    </>
  );
}
