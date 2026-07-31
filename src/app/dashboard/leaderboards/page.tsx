'use client';

import { useMemo, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Reveal from '@/components/Reveal';
import { Icon, CurrencyGlyph, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { formatAmount } from '@/lib/api';

type Category = 'denarius' | 'blocks' | 'rank' | 'pvp' | 'bosses' | 'parkour';

interface LeaderRow {
  rank: number;
  name: string;
  value: number;
  display: string;
}

interface CategoryMeta {
  key: Category;
  label: string;
  icon: IconName;
  currency?: 'denarius';
  valueHeader: string;
  accent: string;
}

const CATEGORIES: CategoryMeta[] = [
  { key: 'blocks', label: 'Blocks Mined', icon: 'pickaxe', valueHeader: 'Blocks', accent: '#d4af37' },
  { key: 'denarius', label: 'Denarius', icon: 'coins', currency: 'denarius', valueHeader: 'Balance', accent: '#e8c563' },
  { key: 'rank', label: 'Rank', icon: 'crown', valueHeader: 'Rank', accent: '#f5e1a4' },
  { key: 'pvp', label: 'PvP Kills', icon: 'swords', valueHeader: 'Kills', accent: '#e0533a' },
  { key: 'bosses', label: 'Boss Kills', icon: 'skull', valueHeader: 'Bosses', accent: '#b06bd6' },
  { key: 'parkour', label: 'Parkour', icon: 'zap', valueHeader: 'Best Time', accent: '#4adede' },
];

// Generate a deterministic, dense demo leaderboard per category so the page is
// fully populated. Each board is long enough to place the player deep in the
// field with competitors both above and below.
function buildBoard(cat: Category): LeaderRow[] {
  const names = [
    'CaesarAugustus', 'MarcusAurelius', 'TrajanOptimus', 'Hadrianus', 'ScipioAfricanus',
    'CiceroOrator', 'PompeiusMagnus', 'AugustusPrimus', 'TiberiusClaudius', 'NervaTrajan',
    'VespasianFlavius', 'AntoninusPius', 'LuciusVerus', 'CommodusAntoninus', 'SeptimiusSeverus',
    'CaracallaSeverus', 'DiocletianMax', 'ConstantineGr8', 'ValentinianI', 'TheodosiusI',
    'JustinianGr8', 'Belisarius', 'NarsesGeneral', 'HeracliusEmp', 'LeoIIItheIsaurian',
    'AurelianRestitutor', 'ClaudiusGothicus', 'QuintusFabius', 'GaiusMarius', 'SullaFelix',
  ];
  const base: Record<Category, number> = {
    denarius: 48200000,
    blocks: 184000000,
    rank: 10,
    pvp: 4820,
    bosses: 312,
    parkour: 42, // seconds (lower is better) — handled specially below
  };
  return names.map((name, i) => {
    const factor = 1 - i * 0.035 - (i % 3) * 0.01;
    let raw: number;
    let display: string;
    if (cat === 'parkour') {
      // Best time: ascends as rank grows (slower = worse). Start fast, get slower.
      const seconds = base[cat] + i * 1.6 + (i % 2) * 0.4;
      raw = seconds;
      display = `${seconds.toFixed(1)}s`;
    } else if (cat === 'rank') {
      raw = Math.max(1, 10 - Math.floor(i / 3));
      const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
      display = roman[Math.min(raw - 1, 9)];
    } else if (cat === 'pvp' || cat === 'bosses') {
      raw = Math.max(0, Math.round(base[cat] * factor));
      display = formatAmount(raw);
    } else {
      raw = Math.max(0, Math.round(base[cat] * factor));
      display = formatAmount(raw);
    }
    return { rank: i + 1, name, value: raw, display };
  });
}

// The current player's demo position per category (1-indexed).
const MY_POSITION: Record<Category, number> = {
  blocks: 7,
  denarius: 12,
  rank: 5,
  pvp: 18,
  bosses: 9,
  parkour: 14,
};

const MY_NAME = 'AugustusPrimus';
const WINDOW = 10; // show ~10 rows centered on the player's rank.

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
  const [category, setCategory] = useState<Category>('blocks');

  const board = useMemo(() => buildBoard(category), [category]);
  const cat = CATEGORIES.find((c) => c.key === category)!;
  const myRank = MY_POSITION[category];

  // Build a window of ~WINDOW rows around the player, always including the
  // top 3 (the podium) so the leaders are visible even from deep in the field.
  const half = Math.floor(WINDOW / 2);
  let start = Math.max(0, myRank - 1 - half);
  let end = start + WINDOW;
  if (end > board.length) {
    end = board.length;
    start = Math.max(0, end - WINDOW);
  }
  const windowRows = board.slice(start, end);
  const podium = board.slice(0, 3);

  // Merge podium into the window if the window doesn't already cover them.
  const podiumRanks = new Set(podium.map((r) => r.rank));
  const windowRanks = new Set(windowRows.map((r) => r.rank));
  const missingPodium = podium.filter((r) => !windowRanks.has(r.rank));
  const rows = [...missingPodium, ...windowRows];
  const showDivider = missingPodium.length > 0;

  const myRow = board[myRank - 1];

  return (
    <div className="leaderboards">
      <Styles />

      <header className="page-header">
        <span className="eyebrow">Hall of Conquerors</span>
        <h1>
          The <span className="text-gradient-gold">Leaderboards</span>
        </h1>
        <p>Where you stand against the rest of the empire &mdash; choose your proving ground.</p>
      </header>

      {/* ───────────── CATEGORY TABS ───────────── */}
      <div className="tabs" role="tablist" aria-label="Leaderboard category">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            role="tab"
            aria-selected={category === c.key}
            className={`tab ${category === c.key ? 'active' : ''}`}
            style={category === c.key ? { ['--tab-color' as string]: c.accent } : undefined}
            onClick={() => setCategory(c.key)}
          >
            <span aria-hidden className="tab-icon">
              {c.currency ? (
                <CurrencyGlyph currency={c.currency} size={15} />
              ) : (
                <Icon name={c.icon} size={15} />
              )}
            </span>
            {c.label}
          </button>
        ))}
      </div>

      {/* ───────────── MY RANK HERO ───────────── */}
      <Reveal
        className="card my-rank"
        style={{ ['--cat-color' as string]: cat.accent }}
      >
        <div className="my-rank-glow" aria-hidden />
        <div className="my-rank-left">
          <div className="my-rank-num">#{formatAmount(myRank)}</div>
          <div className="my-rank-meta">
            <div className="my-rank-name">{me}</div>
            <div className="my-rank-sub">
              Your position · <span style={{ color: cat.accent }}>{cat.label}</span>
            </div>
          </div>
        </div>
        <div className="my-rank-right">
          <div className="my-rank-value">{myRow?.display ?? '—'}</div>
          <div className="my-rank-of">of {formatAmount(board.length)} ranked</div>
        </div>
      </Reveal>

      {/* ───────────── NEIGHBORHOOD TABLE ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Top Competitors</h2>
          <span className="block-sub">Around your rank · top 10</span>
        </div>
        <div className="card lb-table-card">
          <table className="lb-table">
            <thead>
              <tr>
                <th style={{ width: 80 }}>Rank</th>
                <th>Player</th>
                <th style={{ textAlign: 'right' }}>{cat.valueHeader}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const isMe =
                  row.name.toLowerCase() === me.toLowerCase() || row.name === MY_NAME;
                const onPodium = row.rank <= 3;
                return (
                  <tr
                    key={row.rank}
                    className={`${isMe ? 'is-me' : ''} ${onPodium ? `podium podium-${row.rank}` : ''}`}
                  >
                    <td className="rank-cell">
                      {onPodium ? <span className="medal">{row.rank}</span> : row.rank}
                    </td>
                    <td className="name-cell">
                      <span className="name-text">{row.name}</span>
                      {isMe && <span className="me-tag">You</span>}
                    </td>
                    <td style={{ textAlign: 'right' }} className="value-cell">
                      {row.display}
                    </td>
                  </tr>
                );
              })}
              {showDivider && (
                <tr className="gap-row" aria-hidden>
                  <td colSpan={3}>
                    <span className="gap-mark">···</span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* ───────────── PODIUM SUMMARY ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>The Podium</h2>
          <span className="block-sub">Top 3 in {cat.label}</span>
        </div>
        <div className="podium-grid">
          {podium.map((row, i) => (
            <Reveal
              key={row.rank}
              className={`card podium-card podium-card-${row.rank}`}
              delay={i * 70}
              style={{ ['--cat-color' as string]: cat.accent }}
            >
              <div className="podium-place">#{row.rank}</div>
              <div className="podium-name">{row.name}</div>
              <div className="podium-value">{row.display}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

/** Scoped <style> — matches the dashboard page's Styles() pattern. */
function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: LB_CSS }} />;
}

const LB_CSS = `
.leaderboards {
  /* container */
}
.page-header {
  margin-bottom: 2rem;
}
.page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.page-header p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* ─── CATEGORY TABS ─── */
.tabs {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}
.tab {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  font-family: var(--font-body);
  cursor: pointer;
  transition: var(--transition);
}
.tab:hover {
  color: var(--imperium-marble);
  background: rgba(212, 175, 55, 0.06);
  border-color: var(--border);
}
.tab.active {
  color: #1a1208;
  background: linear-gradient(135deg, var(--tab-color, var(--imperium-gold-light)), color-mix(in srgb, var(--tab-color, var(--imperium-gold)) 70%, var(--imperium-gold-dark)));
  border-color: var(--tab-color, var(--imperium-gold));
  box-shadow: 0 8px 22px -8px color-mix(in srgb, var(--tab-color, var(--imperium-gold)) 60%, transparent);
}
.tab-icon {
  display: inline-flex;
  align-items: center;
}

/* ─── MY RANK HERO ─── */
.my-rank {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.6rem 1.8rem;
  margin-bottom: 2.25rem;
  border-top: 2px solid var(--cat-color, var(--imperium-gold));
  overflow: hidden;
  background: linear-gradient(135deg, color-mix(in srgb, var(--cat-color, var(--imperium-gold)) 12%, transparent), transparent 70%);
}
.my-rank-glow {
  position: absolute;
  top: -50%;
  right: -10%;
  width: 50%;
  height: 140%;
  background: radial-gradient(circle, color-mix(in srgb, var(--cat-color, var(--imperium-gold)) 16%, transparent), transparent 65%);
  pointer-events: none;
}
.my-rank > * {
  position: relative;
  z-index: 1;
}
.my-rank-left {
  display: flex;
  align-items: center;
  gap: 1.1rem;
}
.my-rank-num {
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 6vw, 3rem);
  font-weight: 900;
  color: var(--cat-color, var(--imperium-gold));
  line-height: 1;
  text-shadow: 0 6px 30px color-mix(in srgb, var(--cat-color, var(--imperium-gold)) 40%, transparent);
}
.my-rank-name {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--imperium-marble);
}
.my-rank-sub {
  font-size: 0.82rem;
  color: var(--text-muted);
}
.my-rank-right {
  text-align: right;
}
.my-rank-value {
  font-size: 1.6rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--cat-color, var(--imperium-gold-light));
}
.my-rank-of {
  font-size: 0.74rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
}

/* ─── BLOCK ─── */
.block {
  margin-bottom: 2.25rem;
}
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.block-head h2 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}
.block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ─── LEADERBOARD TABLE ─── */
.lb-table-card {
  padding: 0.5rem;
  overflow: hidden;
}
.lb-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
}
.lb-table thead th {
  font-family: var(--font-display);
  text-align: left;
  padding: 0.85rem 1.1rem;
  color: var(--imperium-gold);
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-bottom: 1px solid var(--border-strong);
  background: rgba(212, 175, 55, 0.04);
}
.lb-table tbody td {
  padding: 0.8rem 1.1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.07);
  color: var(--imperium-marble);
  font-size: 0.92rem;
}
.lb-table tbody tr {
  transition: background var(--transition);
}
.lb-table tbody tr:hover {
  background: rgba(212, 175, 55, 0.05);
}
.lb-table tbody tr:last-child td {
  border-bottom: none;
}
.rank-cell {
  font-family: var(--font-mono);
  color: var(--text-muted);
  font-weight: 700;
}
.medal {
  display: inline-grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  font-weight: 800;
  font-family: var(--font-display);
}
.medal-1, .podium-1 .medal {
  background: linear-gradient(135deg, #f5e1a4, #d4af37);
  color: #1a1208;
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.5);
}
.podium-2 .medal {
  background: linear-gradient(135deg, #d7d7d7, #9aa0a6);
  color: #1a1208;
}
.podium-3 .medal {
  background: linear-gradient(135deg, #d7a878, #a06b45);
  color: #1a1208;
}
.name-cell {
  font-weight: 600;
}
.name-text {
  color: var(--imperium-marble);
}
.me-tag {
  margin-left: 0.6rem;
  padding: 0.1rem 0.45rem;
  border-radius: 4px;
  font-size: 0.68rem;
  font-weight: 800;
  color: #1a1208;
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.value-cell {
  font-family: var(--font-mono);
  font-weight: 800;
  color: var(--imperium-gold-light);
}
.is-me {
  background: rgba(212, 175, 55, 0.1) !important;
}
.is-me .name-text {
  color: var(--imperium-gold);
}
.gap-row td {
  text-align: center;
  padding: 0.4rem;
  border-bottom: none;
}
.gap-mark {
  color: var(--text-dim);
  letter-spacing: 0.4em;
  font-family: var(--font-mono);
}

/* ─── PODIUM CARDS ─── */
.podium-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}
.podium-card {
  padding: 1.4rem;
  border-top: 2px solid var(--cat-color, var(--imperium-gold));
  text-align: center;
}
.podium-card-1 {
  border-top-color: #f5e1a4;
  background: linear-gradient(160deg, rgba(245, 225, 164, 0.12), transparent 70%);
}
.podium-card-2 {
  border-top-color: #d7d7d7;
  background: linear-gradient(160deg, rgba(215, 215, 215, 0.08), transparent 70%);
}
.podium-card-3 {
  border-top-color: #d7a878;
  background: linear-gradient(160deg, rgba(215, 168, 120, 0.1), transparent 70%);
}
.podium-place {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--cat-color, var(--imperium-gold));
  margin-bottom: 0.3rem;
}
.podium-name {
  font-weight: 700;
  color: var(--imperium-marble);
  font-size: 1rem;
  margin-bottom: 0.35rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.podium-value {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.05rem;
  color: var(--imperium-gold-light);
}

@media (max-width: 600px) {
  .my-rank {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
  }
  .my-rank-right {
    text-align: left;
  }
}
`;
