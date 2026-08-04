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

// Session stats and rank-up history require endpoints that aren't built yet.
// Using real achievements data from /api/player/achievements.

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
                    <Tile icon="clock" label="Playtime" value={formatPlaytime(s.playtimeHours)} accent="var(--imperium-gold)" />
                  </div>
                </Section>

                {/* PVP */}
                <Section title="PvP Combat">
                  <div className="grid">
                    <Tile icon="swords" label="Kills (total)" value={formatAmount(s.kills)} accent="var(--imperium-blood-light)" />
                    <Tile icon="skull" label="Deaths (total)" value={formatAmount(s.deaths)} />
                    <Tile icon="scale" label="K/D Ratio" value={computeKdr(s)} accent="var(--imperium-gold)" />
                  </div>
                  {typeof s.trophies === 'number' ? (
                    <div className="grid" style={{ marginTop: '1rem' }}>
                      <Tile icon="trophy" label="Trophies" value={formatAmount(s.trophies)} accent="var(--imperium-gold)" />
                    </div>
                  ) : null}
                </Section>

                {/* Achievements (real data from /api/player/achievements) */}
                <AsyncCard load={() => apiFetch<{ achievements: Array<{ achievementId: string; progress: number; completed: boolean; claimed: boolean }> }>('/api/player/achievements')} bare>
                  {(rawAchv) => {
                    const achvData = rawAchv as { achievements: Array<{ achievementId: string; progress: number; completed: boolean; claimed: boolean }> } | null;
                    const achvs = achvData?.achievements ?? [];
                    if (achvs.length === 0) return null;
                    return (
                      <Section title="Achievement Progress">
                        <div className="achv-list">
                          {achvs.slice(0, 20).map((a) => (
                            <div key={a.achievementId} className={`card achv ${a.completed ? 'done' : ''}`}>
                              <div className="achv-top">
                                <span className="achv-icon" aria-hidden><Icon name="trophy" size={18} /></span>
                                <div className="achv-meta">
                                  <div className="achv-name">{a.achievementId.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}</div>
                                  <div className="achv-desc">{a.completed ? 'Completed' : `In progress (${a.progress})`}</div>
                                </div>
                                {a.completed && <span className="achv-pct">Done</span>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </Section>
                    );
                  }}
                </AsyncCard>
              </>
            );
          }}
        </AsyncCard>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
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
      ` }} />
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
