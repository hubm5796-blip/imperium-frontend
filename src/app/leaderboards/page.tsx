'use client';

import { useState } from 'react';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';

type Category =
  | 'blocks'
  | 'denarius'
  | 'rank'
  | 'prestige'
  | 'bosses'
  | 'pvp'
  | 'parkour'
  | 'votestreak';

type TimePeriod = 'all' | 'monthly' | 'weekly';

interface Player {
  name: string;
  rank: number;
  prestige: number;
  value: number;
  display: string;
}

interface CategoryMeta {
  key: Category;
  label: string;
  short: string;
  icon: IconName;
  valueHeader: string;
  /** Display formatter for the stat value. */
  fmt: (v: number) => string;
}

const ROMAN_NAMES = [
  'Maximus_Aurelius', 'Octavia_Gracchi', 'Cassius_Legio', 'Livia_Praetoria',
  'Brutus_Antony', 'Aurelia_Vesta', 'Tiberius_Decius', 'Cornelia_Pax',
  'Lucius_Tradebaron', 'Servilia_Cato', 'Flavius_Mint', 'Valeria_Spartacus',
  'Decimus_Arena', 'Severus_Gladius', 'Antonia_Forum', 'Quintus_Bridge',
  'Julia_Olympus', 'Marcellus_Vine', 'Drusilla_Marble', 'Gaius_Quarry',
];

const RANK_TITLES = [
  'Plebeian', 'Tiro', 'Fossor', 'Operarius', 'Legionary',
  'Centurion', 'Proconsul', 'Consul', 'Senator', 'Imperator',
];

const RANK_COLORS = [
  '#9aa0a6', '#cfcfcf', '#d7a878', '#b0b0b0', '#e8c563',
  '#e0533a', '#4adede', '#3f74c4', '#8a6a4a', '#f5e1a4',
];

/** Convert 1..10 to Roman numeral. */
function toRoman(n: number): string {
  const map: [number, string][] = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let out = '';
  let rest = Math.max(1, Math.min(10, n));
  for (const [v, s] of map) {
    while (rest >= v) {
      out += s;
      rest -= v;
    }
  }
  return out;
}

const fmtNum = (v: number) => v.toLocaleString('en-US');

const CATEGORIES: CategoryMeta[] = [
  { key: 'blocks', label: 'Blocks Mined', short: 'Blocks', icon: 'pickaxe', valueHeader: 'Blocks', fmt: fmtNum },
  { key: 'denarius', label: 'Denarius Earned', short: 'Denarius', icon: 'coins', valueHeader: 'Denarius', fmt: fmtNum },
  { key: 'rank', label: 'Rank', short: 'Rank', icon: 'crown', valueHeader: 'Rank', fmt: (v) => RANK_TITLES[v - 1] ?? `Rank ${v}` },
  { key: 'prestige', label: 'Prestige', short: 'Prestige', icon: 'star', valueHeader: 'Prestige', fmt: (v) => `Prestige ${v}` },
  { key: 'bosses', label: 'Boss Kills', short: 'Bosses', icon: 'swords', valueHeader: 'Kills', fmt: fmtNum },
  { key: 'pvp', label: 'PvP Kills', short: 'PvP', icon: 'crosshair', valueHeader: 'Kills', fmt: fmtNum },
  { key: 'parkour', label: 'Parkour Times', short: 'Parkour', icon: 'zap', valueHeader: 'Best time', fmt: (v) => `${(v / 1000).toFixed(2)}s` },
  { key: 'votestreak', label: 'Vote Streak', short: 'Votes', icon: 'gift', valueHeader: 'Streak', fmt: (v) => `${v} days` },
];

const PERIODS: { key: TimePeriod; label: string }[] = [
  { key: 'all', label: 'All Time' },
  { key: 'monthly', label: 'Monthly' },
  { key: 'weekly', label: 'Weekly' },
];

const PERIOD_FACTOR: Record<TimePeriod, number> = {
  all: 1,
  monthly: 0.18,
  weekly: 0.045,
};

/** Deterministic base stat per category, used to synthesize the standings. */
const BASE_VALUE: Record<Category, number> = {
  blocks: 184_000_000,
  denarius: 48_200_000,
  rank: 10,
  prestige: 8,
  bosses: 1_240,
  pvp: 9_800,
  parkour: 42_000,
  votestreak: 365,
};

/** For rank/prestige, lower base decays differently than a raw count. */
function decay(category: Category, base: number, i: number): number {
  if (category === 'rank') {
    // rank leaderboard: everyone is high rank, slightly descending
    return Math.max(1, base - Math.floor(i / 6));
  }
  if (category === 'prestige') {
    return Math.max(1, base - Math.floor(i / 4));
  }
  if (category === 'parkour') {
    // parkour times ascend (slower is a larger ms value) so best = smallest
    return base + i * 850 + (i % 3) * 120;
  }
  // count-style stats decay gradually
  const factor = 1 - i * 0.05 - (i % 3) * 0.012;
  return Math.max(1, Math.round(base * factor));
}

/** Build a 20-player standings list for a category + time period. */
function buildBoard(category: Category, period: TimePeriod): Player[] {
  const factor = PERIOD_FACTOR[period];
  return ROMAN_NAMES.map((name, i) => {
    const prestige = Math.max(0, 4 - Math.floor(i / 5) + (i % 2));
    const rank = Math.max(1, Math.min(10, 10 - Math.floor(i / 3)));
    const raw = decay(category, BASE_VALUE[category], i);
    const value = category === 'rank' || category === 'prestige' ? raw : Math.max(1, Math.round(raw * factor));
    return { name, rank, prestige, value, display: '' };
  })
    .sort((a, b) => {
      if (category === 'parkour') return a.value - b.value; // lowest time wins
      return b.value - a.value;
    })
    .map((p, idx) => ({ ...p, display: fmtDisplay(category, p.value) }))
    .map((p, idx) => ({ ...p, rank: idx === 0 ? p.rank : p.rank })); // keep their ladder rank
}

function fmtDisplay(category: Category, value: number): string {
  const meta = CATEGORIES.find((c) => c.key === category)!;
  return meta.fmt(value);
}

// The viewing player's demo position — used for the sticky "Your Position" card.
const MY_NAME = 'Maximus_Aurelius';
const MY_POSITION: Record<Category, number> = {
  blocks: 7,
  denarius: 4,
  rank: 3,
  prestige: 2,
  bosses: 11,
  pvp: 9,
  parkour: 14,
  votestreak: 6,
};

export default function LeaderboardsPage() {
  const [category, setCategory] = useState<Category>('blocks');
  const [period, setPeriod] = useState<TimePeriod>('all');

  const meta = CATEGORIES.find((c) => c.key === category)!;
  const board = buildBoard(category, period);
  const podium = board.slice(0, 3);
  const rest = board.slice(3);
  const myRank = MY_POSITION[category];
  const myRow = board[myRank - 1];

  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* ───────────── Header ───────────── */}
      <section className="lb-head">
        <Reveal>
          <span className="eyebrow">Arena of Champions</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="lb-title">
            The <span className="text-gradient-gold">Arena</span> of Champions
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <div className="lb-wreath" aria-hidden>
            <span className="lb-wreath-mark">&#10086;</span>
          </div>
        </Reveal>
        <Reveal delay={280}>
          <p className="lb-lead">
            Where the empire&apos;s greatest are crowned. Eight arenas, eight ways to etch your name
            into legend &mdash; these standings are a preview until the realm goes live.
          </p>
        </Reveal>
      </section>

      {/* ───────────── Category tabs ───────────── */}
      <Reveal>
        <div className="lb-tabs" role="tablist" aria-label="Leaderboard category">
          {CATEGORIES.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={category === c.key}
              className={`lb-tab ${category === c.key ? 'active' : ''}`}
              onClick={() => setCategory(c.key)}
            >
              <span className="lb-tab-icon" aria-hidden>
                <Icon name={c.icon} size={16} />
              </span>
              <span className="lb-tab-label">{c.short}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* ───────────── Time period filter ───────────── */}
      <Reveal>
        <div className="lb-period" role="tablist" aria-label="Time period">
          {PERIODS.map((p) => (
            <button
              key={p.key}
              role="tab"
              aria-selected={period === p.key}
              className={`lb-period-btn ${period === p.key ? 'active' : ''}`}
              onClick={() => setPeriod(p.key)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </Reveal>

      {/* ───────────── Podium ───────────── */}
      <section className="lb-podium" aria-label="Top three champions">
        {[1, 0, 2].map((idx, i) => {
          const p = podium[idx];
          if (!p) return null;
          const place = idx + 1;
          return (
            <Reveal key={p.name + place} delay={i * 120}>
              <article className={`podium-card place-${place}`}>
                <div className="podium-medal" aria-hidden>
                  {place === 1 ? <Icon name="crown" size={28} /> : <span className="podium-medal-num">{place}</span>}
                </div>
                <div className="podium-avatar" aria-hidden>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`https://mc-heads.net/avatar/${p.name}/96`} alt="" />
                </div>
                <div className="podium-name">{p.name}</div>
                <div className="podium-rank">
                  <span className="podium-rank-num" style={{ color: RANK_COLORS[p.rank - 1] }}>
                    {toRoman(p.rank)}
                  </span>
                  <span className="podium-prestige">P{p.prestige}</span>
                </div>
                <div className="podium-value">{p.display}</div>
                <div className="podium-sub">{meta.short}</div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* ───────────── Remaining standings ───────────── */}
      <section className="lb-standings" aria-label={`Rank 4 through ${board.length}`}>
        <Reveal>
          <div className="lb-standings-head">
            <span className="eyebrow">The Contenders</span>
            <h2 className="lb-standings-title">Ranks 4 &ndash; {board.length}</h2>
          </div>
        </Reveal>
        <div className="lb-cards">
          {rest.map((p, i) => (
            <Reveal key={p.name} delay={Math.min(i * 35, 350)}>
              <div className="lb-row">
                <div className="lb-row-pos">#{i + 4}</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://mc-heads.net/avatar/${p.name}/48`}
                  alt=""
                  className="lb-row-avatar"
                  loading="lazy"
                />
                <div className="lb-row-name">
                  <span className="lb-row-handle">{p.name}</span>
                  <span className="lb-row-sub">
                    <span className="lb-row-rank" style={{ color: RANK_COLORS[p.rank - 1] }}>
                      {toRoman(p.rank)}
                    </span>
                    <span className="lb-row-dot" aria-hidden>&middot;</span>
                    <span className="lb-row-prestige">Prestige {p.prestige}</span>
                  </span>
                </div>
                <div className="lb-row-value">{p.display}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── Your position (sticky) ───────────── */}
      {myRow && (
        <div className="lb-yours-wrap">
          <div className="lb-yours" aria-label="Your position">
            <div className="lb-yours-left">
              <div className="lb-yours-pos">#{myRank}</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://mc-heads.net/avatar/${MY_NAME}/48`}
                alt=""
                className="lb-yours-avatar"
              />
              <div className="lb-yours-meta">
                <span className="lb-yours-name">{myRow.name}</span>
                <span className="lb-yours-sub">
                  Your position &middot; {meta.label} &middot; {PERIODS.find((p) => p.key === period)!.label}
                </span>
              </div>
            </div>
            <div className="lb-yours-value">
              <span className="lb-yours-num">{myRow.display}</span>
              <span className="lb-yours-label">{meta.short}</span>
            </div>
          </div>
        </div>
      )}

      <Reveal>
        <p className="lb-disclaimer">
          Standings are illustrative and will be replaced by live data when the server launches.
        </p>
      </Reveal>
    </SiteLayout>
  );
}

const CSS = `
/* ===================== HEADER ===================== */
.lb-head {
  text-align: center;
  max-width: 760px;
  margin: 0 auto 2.5rem;
}
.lb-title {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 7vw, 4.25rem);
  font-weight: 900;
  letter-spacing: 0.01em;
  line-height: 1.05;
  margin-bottom: 0.5rem;
  text-shadow: 0 12px 50px rgba(0, 0, 0, 0.6);
}
.lb-wreath {
  display: flex;
  justify-content: center;
  margin: 0.25rem 0 1rem;
}
.lb-wreath-mark {
  font-size: 1.6rem;
  color: var(--imperium-gold);
  filter: drop-shadow(0 0 12px rgba(212, 175, 55, 0.4));
}
.lb-lead {
  font-size: clamp(1rem, 2vw, 1.15rem);
  color: var(--text-muted);
  line-height: 1.75;
  max-width: 600px;
  margin: 0 auto;
}

/* ===================== CATEGORY TABS ===================== */
.lb-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin-bottom: 1rem;
}
.lb-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.1rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: rgba(18, 18, 18, 0.55);
  backdrop-filter: blur(8px);
  color: var(--text-muted);
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: var(--transition);
}
.lb-tab:hover {
  color: var(--imperium-gold-light);
  border-color: var(--border-strong);
  transform: translateY(-2px);
}
.lb-tab.active {
  color: #1a1208;
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  border-color: transparent;
  box-shadow: 0 8px 22px -8px rgba(212, 175, 55, 0.6);
}
.lb-tab-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* ===================== TIME PERIOD FILTER ===================== */
.lb-period {
  display: flex;
  gap: 0.35rem;
  justify-content: center;
  margin-bottom: 3rem;
  padding: 0.3rem;
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.6);
  border: 1px solid var(--border);
}
.lb-period-btn {
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-body);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: var(--transition);
}
.lb-period-btn:hover { color: var(--imperium-gold-light); }
.lb-period-btn.active {
  background: rgba(212, 175, 55, 0.16);
  color: var(--imperium-gold-light);
  box-shadow: inset 0 0 0 1px rgba(212, 175, 55, 0.3);
}

/* ===================== PODIUM ===================== */
.lb-podium {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  align-items: end;
  margin-bottom: 3.5rem;
}
.podium-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem 1rem 1.6rem;
  text-align: center;
  background: linear-gradient(180deg, rgba(26, 25, 23, 0.72), rgba(18, 18, 18, 0.55));
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  transition: var(--transition);
  overflow: hidden;
}
.podium-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--podium-color, var(--imperium-gold));
  opacity: 0.9;
}
.podium-card.place-1 {
  --podium-color: #f5e1a4;
  padding-block: 2.75rem 2rem;
  border-color: var(--border-strong);
  box-shadow: 0 0 48px -12px rgba(212, 175, 55, 0.45), 0 0 0 1px rgba(212, 175, 55, 0.2);
  transform: translateY(-0.5rem);
}
.podium-card.place-1::after {
  /* radiant glow behind the champion */
  content: '';
  position: absolute;
  top: -40%;
  left: 50%;
  transform: translateX(-50%);
  width: 80%;
  height: 80%;
  background: radial-gradient(circle, rgba(245, 225, 164, 0.18), transparent 70%);
  pointer-events: none;
  z-index: 0;
}
.podium-card.place-2 { --podium-color: #d8d8d8; }
.podium-card.place-3 { --podium-color: #cd9b6a; }
.podium-card:hover {
  transform: translateY(-6px);
  border-color: var(--podium-color, var(--border-strong));
  box-shadow: 0 24px 48px -20px rgba(0, 0, 0, 0.8);
}
.podium-card.place-1:hover { transform: translateY(-0.5rem) scale(1.02); }
.podium-card > * { position: relative; z-index: 1; }
.podium-medal {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.6rem;
  color: var(--podium-color);
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--podium-color) 50%, transparent));
  line-height: 1;
}
.podium-medal-num { font-size: 1.8rem; }
.podium-avatar img {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-md);
  border: 2px solid var(--podium-color);
  box-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.7);
}
.podium-card.place-1 .podium-avatar img {
  width: 96px;
  height: 96px;
}
.podium-name {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--imperium-gold);
  font-size: 1.05rem;
  word-break: break-all;
  margin-top: 0.25rem;
}
.podium-card.place-1 .podium-name { font-size: 1.2rem; }
.podium-rank {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
}
.podium-rank-num {
  font-family: var(--font-display);
  font-weight: 800;
  text-shadow: 0 0 12px color-mix(in srgb, currentColor 40%, transparent);
}
.podium-prestige {
  color: #d39bff;
  font-weight: 700;
}
.podium-value {
  font-family: var(--font-mono);
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--imperium-marble);
  margin-top: 0.35rem;
  background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.podium-card.place-1 .podium-value { font-size: 1.7rem; }
.podium-sub {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-muted);
}

/* ===================== STANDINGS LIST ===================== */
.lb-standings-head {
  text-align: center;
  margin-bottom: 1.5rem;
}
.lb-standings-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  margin-top: 0.25rem;
}
.lb-cards {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding-bottom: 7rem; /* room for the sticky card */
}
.lb-row {
  display: grid;
  grid-template-columns: 56px 56px 1fr auto;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1.1rem;
  background: var(--bg-card);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  transition: var(--transition);
}
.lb-row:hover {
  border-color: var(--border-strong);
  transform: translateX(4px);
  background: rgba(212, 175, 55, 0.05);
}
.lb-row-pos {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
  color: var(--text-muted);
  text-align: center;
}
.lb-row-avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
}
.lb-row-name {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.lb-row-handle {
  font-weight: 700;
  color: var(--text);
  font-size: 0.95rem;
  word-break: break-all;
}
.lb-row-sub {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}
.lb-row-rank {
  font-family: var(--font-display);
  font-weight: 800;
}
.lb-row-dot { color: var(--text-dim); }
.lb-row-value {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--imperium-gold-light);
  white-space: nowrap;
  text-align: right;
}

/* ===================== YOUR POSITION (STICKY) ===================== */
.lb-yours-wrap {
  position: sticky;
  bottom: 1rem;
  z-index: 20;
  margin-top: -6rem;
}
.lb-yours {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.35rem;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(38, 32, 16, 0.92), rgba(18, 18, 18, 0.92));
  backdrop-filter: blur(16px) saturate(160%);
  border: 1px solid var(--border-strong);
  box-shadow: 0 20px 50px -16px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(212, 175, 55, 0.15);
}
.lb-yours-left {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
}
.lb-yours-pos {
  font-family: var(--font-display);
  font-weight: 900;
  font-size: 1.4rem;
  color: var(--imperium-gold);
  min-width: 44px;
}
.lb-yours-avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
}
.lb-yours-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.lb-yours-name {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text);
}
.lb-yours-sub {
  font-size: 0.76rem;
  color: var(--text-muted);
}
.lb-yours-value {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.lb-yours-num {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.3rem;
  color: var(--imperium-gold-light);
}
.lb-yours-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-muted);
}

/* ===================== MISC ===================== */
.lb-disclaimer {
  text-align: center;
  color: var(--text-dim);
  font-size: 0.85rem;
  margin-top: 2.5rem;
}

/* ===================== RESPONSIVE ===================== */
@media (max-width: 720px) {
  .lb-podium { grid-template-columns: 1fr; }
  .podium-card.place-1 { order: -1; transform: none; }
  .podium-card.place-1:hover { transform: scale(1.02); }
}
@media (max-width: 560px) {
  .lb-row {
    grid-template-columns: 40px 44px 1fr auto;
    gap: 0.7rem;
    padding: 0.75rem 0.85rem;
  }
  .lb-row-avatar { width: 40px; height: 40px; }
  .lb-tab-label { display: none; }
  .lb-tab { padding: 0.6rem 0.75rem; }
  .lb-tab-icon { margin: 0; }
}
`;
