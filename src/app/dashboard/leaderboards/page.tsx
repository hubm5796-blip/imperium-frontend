'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Reveal from '@/components/Reveal';
import { Icon, CurrencyGlyph, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { formatAmount } from '@/lib/api';

// Only categories backed by a real /api/leaderboards?type=<key> endpoint.
// (rank, pvp, bosses, parkour have no API support and were removed.)
type Category = 'denarius' | 'blocks' | 'prestige' | 'playtime';

/** A single leaderboard row as returned by GET /api/leaderboards?type=. */
interface LeaderEntry {
  rank: number;
  uuid: string;
  username: string;
  value: number;
  secondary?: number;
}

interface CategoryMeta {
  key: Category;
  label: string;
  icon: IconName;
  currency?: 'denarius';
  valueHeader: string;
  accent: string;
  /** Format the primary `value` for display. */
  format: (value: number, secondary?: number) => string;
}

/** Format a duration given in seconds as "1d 4h 20m". */
function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '0m';
  const h = Math.floor(seconds / 3600);
  const m = Math.round((seconds % 3600) / 60);
  const d = Math.floor(h / 24);
  const hh = h % 24;
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (hh > 0) parts.push(`${hh}h`);
  if (m > 0 || parts.length === 0) parts.push(`${m}m`);
  return parts.join(' ');
}

const CATEGORIES: CategoryMeta[] = [
  {
    key: 'blocks',
    label: 'Blocks Mined',
    icon: 'pickaxe',
    valueHeader: 'Blocks',
    accent: '#d4af37',
    format: (v) => formatAmount(v),
  },
  {
    key: 'denarius',
    label: 'Denarius',
    icon: 'coins',
    currency: 'denarius',
    valueHeader: 'Balance',
    accent: '#e8c563',
    format: (v) => formatAmount(v),
  },
  {
    key: 'prestige',
    label: 'Prestige',
    icon: 'star',
    valueHeader: 'Prestige',
    accent: '#b06bd6',
    format: (v) => formatAmount(v),
  },
  {
    key: 'playtime',
    label: 'Playtime',
    icon: 'clock',
    valueHeader: 'Playtime',
    accent: '#4adede',
    // Backend stores playtime in seconds (see /api/player/stats).
    format: (v) => formatDuration(v),
  },
];

type FetchState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; entries: LeaderEntry[] };

export default function LeaderboardsPage() {
  return (
    <DashboardShell>
      <Leaderboards />
    </DashboardShell>
  );
}

function Leaderboards() {
  const { user } = useAuth();
  // The viewing player's Minecraft identity, if linked.
  const myUuid = (user?.minecraft?.uuid ?? '').toLowerCase();
  const myName = (user?.minecraft?.username ?? user?.discord?.username ?? '').toLowerCase();
  const me = user?.minecraft?.username ?? user?.discord?.username ?? 'You';

  const [category, setCategory] = useState<Category>('blocks');
  const [state, setState] = useState<FetchState>({ status: 'loading' });

  const cat = CATEGORIES.find((c) => c.key === category)!;

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });

    fetch(`/api/leaderboards?type=${category}`, { credentials: 'include' })
      .then(async (res) => {
        if (cancelled) return;
        if (!res.ok) {
          throw new Error(`Leaderboards request failed (${res.status})`);
        }
        const data = (await res.json()) as { entries?: LeaderEntry[] };
        if (cancelled) return;
        const entries = Array.isArray(data.entries) ? data.entries : [];
        setState({ status: 'success', entries });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : 'Failed to load leaderboard.';
        setState({ status: 'error', message });
      });

    return () => {
      cancelled = true;
    };
  }, [category]);

  // Resolve the viewing player's row from real data (no fake position).
  const myRow =
    state.status === 'success'
      ? state.entries.find(
          (e) =>
            (myUuid && e.uuid.toLowerCase() === myUuid) ||
            (myName && e.username.toLowerCase() === myName)
        )
      : undefined;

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

      {/* ───────────── MY RANK HERO (only if in the real leaderboard) ───────────── */}
      {state.status === 'success' && myRow && (
        <Reveal
          className="card my-rank"
          style={{ ['--cat-color' as string]: cat.accent }}
        >
          <div className="my-rank-glow" aria-hidden />
          <div className="my-rank-left">
            <div className="my-rank-num">#{formatAmount(myRow.rank)}</div>
            <div className="my-rank-meta">
              <div className="my-rank-name">{me}</div>
              <div className="my-rank-sub">
                Your position · <span style={{ color: cat.accent }}>{cat.label}</span>
              </div>
            </div>
          </div>
          <div className="my-rank-right">
            <div className="my-rank-value">{cat.format(myRow.value, myRow.secondary)}</div>
            <div className="my-rank-of">of {formatAmount(state.entries.length)} ranked</div>
          </div>
        </Reveal>
      )}

      {/* ───────────── LOADING ───────────── */}
      {state.status === 'loading' && (
        <section className="block">
          <div className="block-head">
            <h2>Top Competitors</h2>
            <span className="block-sub">Loading…</span>
          </div>
          <div className="card lb-table-card">
            <div className="lb-skeleton-list" aria-hidden>
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="skeleton lb-skeleton-row" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── ERROR ───────────── */}
      {state.status === 'error' && (
        <section className="block">
          <div className="card lb-state">
            <div className="lb-state-icon" aria-hidden>
              <Icon name="alert" size={28} />
            </div>
            <div className="lb-state-title">Couldn&apos;t load the leaderboard</div>
            <p className="lb-state-text">
              The {cat.label} board is unavailable right now. {state.message} Please try again in a moment.
            </p>
          </div>
        </section>
      )}

      {/* ───────────── EMPTY ───────────── */}
      {state.status === 'success' && state.entries.length === 0 && (
        <section className="block">
          <div className="card lb-state">
            <div className="lb-state-icon" aria-hidden>
              <Icon name="trophy" size={28} />
            </div>
            <div className="lb-state-title">No rankings yet</div>
            <p className="lb-state-text">
              The {cat.label} leaderboard has no entries. Be the first to claim the top spot.
            </p>
          </div>
        </section>
      )}

      {/* ───────────── NEIGHBORHOOD TABLE ───────────── */}
      {state.status === 'success' && state.entries.length > 0 && (
        <section className="block">
          <div className="block-head">
            <h2>Top Competitors</h2>
            <span className="block-sub">Top {Math.min(20, state.entries.length)}</span>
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
                {state.entries.map((row) => {
                  const isMe =
                    (myUuid && row.uuid.toLowerCase() === myUuid) ||
                    (myName && row.username.toLowerCase() === myName);
                  const onPodium = row.rank <= 3;
                  return (
                    <tr
                      key={`${row.uuid}-${row.rank}`}
                      className={`${isMe ? 'is-me' : ''} ${onPodium ? `podium podium-${row.rank}` : ''}`}
                    >
                      <td className="rank-cell">
                        {onPodium ? <span className="medal">{row.rank}</span> : row.rank}
                      </td>
                      <td className="name-cell">
                        <span className="name-text">{row.username || 'Unknown'}</span>
                        {isMe && <span className="me-tag">You</span>}
                      </td>
                      <td style={{ textAlign: 'right' }} className="value-cell">
                        {cat.format(row.value, row.secondary)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ───────────── PODIUM SUMMARY ───────────── */}
      {state.status === 'success' && state.entries.length > 0 && (
        <section className="block">
          <div className="block-head">
            <h2>The Podium</h2>
            <span className="block-sub">Top 3 in {cat.label}</span>
          </div>
          <div className="podium-grid">
            {state.entries.slice(0, 3).map((row, i) => (
              <Reveal
                key={`${row.uuid}-${row.rank}`}
                className={`card podium-card podium-card-${row.rank}`}
                delay={i * 70}
                style={{ ['--cat-color' as string]: cat.accent }}
              >
                <div className="podium-place">#{row.rank}</div>
                <div className="podium-name">{row.username || 'Unknown'}</div>
                <div className="podium-value">{cat.format(row.value, row.secondary)}</div>
              </Reveal>
            ))}
          </div>
        </section>
      )}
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
  color: var(--imperium-gold);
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
  color: var(--imperium-gold);
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.5);
}
.podium-2 .medal {
  background: linear-gradient(135deg, #d7d7d7, #9aa0a6);
  color: var(--imperium-gold);
}
.podium-3 .medal {
  background: linear-gradient(135deg, #d7a878, #a06b45);
  color: var(--imperium-gold);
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
  color: var(--imperium-gold);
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

/* ─── SKELETON (loading) ─── */
.lb-skeleton-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.85rem 1rem 1rem;
}
.lb-skeleton-row {
  height: 2.6rem;
  width: 100%;
  border-radius: var(--radius-sm);
}

/* ─── EMPTY / ERROR STATE ─── */
.lb-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2.5rem 1.5rem;
}
.lb-state-icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
  margin-bottom: 1rem;
}
.lb-state-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 0.35rem;
}
.lb-state-text {
  color: var(--text-muted);
  font-size: 0.9rem;
  max-width: 420px;
  line-height: 1.6;
  margin: 0;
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
