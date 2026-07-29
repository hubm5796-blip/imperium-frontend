'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { Icon, type IconName } from '@/components/ui';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerStats } from '@/lib/types';
import { toRoman } from '@/lib/gamedata';

function computeKdr(s: PlayerStats): string {
  if (typeof s.kdr === 'number' && Number.isFinite(s.kdr)) return s.kdr.toFixed(2);
  if (s.deaths > 0) return (s.kills / s.deaths).toFixed(2);
  if (s.kills > 0) return s.kills.toFixed(2);
  return '0.00';
}

/** Format playtime hours into "1d 4h 20m" form. */
function formatPlaytime(hours: number): string {
  if (!hours || hours <= 0) return '0m';
  const d = Math.floor(hours / 24);
  const h = Math.floor(hours % 24);
  const m = Math.round((hours % 1) * 60);
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  if (m > 0 || parts.length === 0) parts.push(`${m}m`);
  return parts.join(' ');
}

// Demo session + history data (static until the stats API is live).
const SESSION_BLOCKS = 18450;
const SESSION_KILLS = 32;
const SESSION_DEATHS = 14;

const RANK_HISTORY: { from: number; to: number; when: string }[] = [
  { from: 6, to: 7, when: '2d ago' },
  { from: 5, to: 6, when: '5d ago' },
  { from: 4, to: 5, when: '9d ago' },
  { from: 3, to: 4, when: '14d ago' },
];

const ACHIEVEMENTS: { id: string; name: string; desc: string; progress: number; total: number; icon: IconName }[] = [
  { id: 'a1', name: 'Master Miner', desc: 'Mine 100M blocks', progress: 184000000, total: 100000000, icon: 'pickaxe' },
  { id: 'a2', name: 'PvP Legend', desc: 'Reach 10,000 kills', progress: 4820, total: 10000, icon: 'swords' },
  { id: 'a3', name: 'Wealthy Roman', desc: 'Earn 1B Denarius', progress: 48200000, total: 1000000000, icon: 'coins' },
  { id: 'a4', name: 'Veteran', desc: 'Play 5,000 hours', progress: 4200, total: 5000, icon: 'clock' },
  { id: 'a5', name: 'Prestige Master', desc: 'Reach prestige 25', progress: 12, total: 25, icon: 'star' },
];

export default function StatsPage() {
  return (
    <DashboardShell>
      <div className="stats">
        <header className="page-header">
          <h1>Statistics</h1>
          <p>Your grind across the empire, by the numbers.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerStats>('/api/player/stats')} bare>
          {(raw) => {
            const s = raw as PlayerStats;
            return (
              <>
                {/* Mining + playtime */}
                <Section title="Mining & Activity">
                  <div className="grid">
                    <Tile icon="pickaxe" label="Blocks mined (total)" value={formatAmount(s.blocksMined)} accent="var(--imperium-gold)" />
                    <Tile icon="pickaxe" label="Blocks mined (session)" value={formatAmount(SESSION_BLOCKS)} />
                    <Tile icon="clock" label="Playtime" value={formatPlaytime(s.playtimeHours)} accent="var(--imperium-gold)" />
                    <Tile icon="coins" label="Session Denarius" value={formatAmount(SESSION_BLOCKS * 6)} />
                  </div>
                </Section>

                {/* PVP */}
                <Section title="PvP Combat">
                  <div className="grid">
                    <Tile icon="swords" label="Kills (total)" value={formatAmount(s.kills)} accent="var(--imperium-blood-light)" />
                    <Tile icon="skull" label="Deaths (total)" value={formatAmount(s.deaths)} />
                    <Tile icon="scale" label="K/D Ratio" value={computeKdr(s)} accent="var(--imperium-gold)" />
                    <Tile icon="trophy" label="Kills (session)" value={formatAmount(SESSION_KILLS)} />
                    <Tile icon="skull" label="Deaths (session)" value={formatAmount(SESSION_DEATHS)} />
                    <Tile
                      icon="trophy"
                      label="Session KDR"
                      value={(SESSION_KILLS / Math.max(1, SESSION_DEATHS)).toFixed(2)}
                      accent="var(--imperium-gold)"
                    />
                  </div>
                  {typeof s.mobsKilled === 'number' || typeof s.fishCaught === 'number' ? (
                    <div className="grid" style={{ marginTop: '1rem' }}>
                      {typeof s.mobsKilled === 'number' && (
                        <Tile icon="crosshair" label="Mobs killed" value={formatAmount(s.mobsKilled)} />
                      )}
                      {typeof s.fishCaught === 'number' && (
                        <Tile icon="fish" label="Fish caught" value={formatAmount(s.fishCaught)} />
                      )}
                    </div>
                  ) : null}
                </Section>

                {/* Rank-up history */}
                <Section title="Rank-up History">
                  <div className="timeline card">
                    {RANK_HISTORY.map((h, i) => (
                      <div key={i} className="timeline-row">
                        <span className="timeline-dot" aria-hidden />
                        <div className="timeline-body">
                          <span className="timeline-rank">
                            Rank {toRoman(h.from)} → Rank {toRoman(h.to)}
                          </span>
                          <span className="timeline-when">{h.when}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Section>

                {/* Achievements */}
                <Section title="Achievement Progress">
                  <div className="achv-list">
                    {ACHIEVEMENTS.map((a) => {
                      const pct = Math.min(100, Math.round((a.progress / a.total) * 100));
                      const done = pct >= 100;
                      return (
                        <div key={a.id} className={`card achv ${done ? 'done' : ''}`}>
                          <div className="achv-top">
                            <span className="achv-icon" aria-hidden><Icon name={a.icon} size={18} /></span>
                            <div className="achv-meta">
                              <div className="achv-name">{a.name}</div>
                              <div className="achv-desc">{a.desc}</div>
                            </div>
                            <span className="achv-pct">{pct}%</span>
                          </div>
                          <div className="achv-bar">
                            <div className="achv-fill" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="achv-counts">
                            {formatAmount(a.progress)} / {formatAmount(a.total)}
                            {done && <span className="achv-done">✓ Complete</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Section>
              </>
            );
          }}
        </AsyncCard>
      </div>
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

        .section {
          margin-bottom: 2rem;
        }
        .section h2 {
          font-size: 1.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
        }
        .tile {
          padding: 1.35rem;
        }
        .tile-icon {
          font-size: 1.3rem;
          margin-bottom: 0.4rem;
        }
        .tile-label {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--imperium-gold);
          opacity: 0.85;
          margin-bottom: 0.35rem;
        }
        .tile-value {
          font-size: 1.7rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--text);
        }

        .timeline {
          padding: 1.25rem 1.5rem;
        }
        .timeline-row {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          padding: 0.6rem 0;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
        }
        .timeline-row:last-child {
          border-bottom: none;
        }
        .timeline-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--imperium-gold);
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
          flex-shrink: 0;
        }
        .timeline-body {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          width: 100%;
          gap: 1rem;
        }
        .timeline-rank {
          font-weight: 700;
          color: var(--text);
          font-family: var(--font-display);
        }
        .timeline-when {
          font-size: 0.8rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
        }

        .achv-list {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
        }
        .achv {
          padding: 1.25rem;
        }
        .achv.done {
          border-color: rgba(16, 185, 129, 0.4);
        }
        .achv-top {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.85rem;
        }
        .achv-icon {
          font-size: 1.4rem;
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid var(--border);
          flex-shrink: 0;
        }
        .achv-meta {
          flex: 1;
          min-width: 0;
        }
        .achv-name {
          font-weight: 700;
          color: var(--text);
          font-size: 0.95rem;
        }
        .achv-desc {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .achv-pct {
          font-family: var(--font-mono);
          font-weight: 800;
          color: var(--imperium-gold);
        }
        .achv-bar {
          height: 8px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          overflow: hidden;
          margin-bottom: 0.5rem;
        }
        .achv-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--imperium-gold-dark), var(--imperium-gold-light));
          transition: width 700ms var(--ease);
        }
        .achv.done .achv-fill {
          background: linear-gradient(90deg, #10b981, #6ee7b7);
        }
        .achv-counts {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.76rem;
          font-family: var(--font-mono);
          color: var(--text-dim);
        }
        .achv-done {
          color: #6ee7b7;
          font-weight: 700;
        }
      `}</style>
    </DashboardShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Tile({
  icon,
  label,
  value,
  accent,
}: {
  icon: IconName;
  label: string;
  value: string;
  accent?: string;
}) {
  return (
    <article className="card card-hover tile">
      <div className="tile-icon" aria-hidden>
        <Icon name={icon} size={20} />
      </div>
      <div className="tile-label">{label}</div>
      <div className="tile-value" style={accent ? { color: accent } : undefined}>
        {value}
      </div>
    </article>
  );
}
