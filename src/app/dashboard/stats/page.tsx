'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerStats } from '@/lib/types';

function computeKdr(s: PlayerStats): string {
  if (typeof s.kdr === 'number' && Number.isFinite(s.kdr)) return s.kdr.toFixed(2);
  if (s.deaths > 0) return (s.kills / s.deaths).toFixed(2);
  if (s.kills > 0) return s.kills.toFixed(2);
  return '0.00';
}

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
            const tiles: { label: string; value: string; icon: string; accent?: string }[] = [
              { label: 'Blocks mined', value: formatAmount(s.blocksMined), icon: '⛏' },
              { label: 'Playtime', value: `${formatAmount(s.playtimeHours)}h`, icon: '⌛' },
              { label: 'Kills', value: formatAmount(s.kills), icon: '⚔', accent: 'var(--imperium-blood-light)' },
              { label: 'Deaths', value: formatAmount(s.deaths), icon: '💀' },
              { label: 'K/D Ratio', value: computeKdr(s), icon: '⚖', accent: 'var(--imperium-gold)' },
            ];
            if (typeof s.mobsKilled === 'number') {
              tiles.push({ label: 'Mobs killed', value: formatAmount(s.mobsKilled), icon: '🗡' });
            }
            if (typeof s.fishCaught === 'number') {
              tiles.push({ label: 'Fish caught', value: formatAmount(s.fishCaught), icon: '🎣' });
            }
            return (
              <div className="grid">
                {tiles.map((t) => (
                  <article key={t.label} className="card card-hover tile">
                    <div className="tile-icon" aria-hidden>
                      {t.icon}
                    </div>
                    <div className="tile-label">{t.label}</div>
                    <div className="tile-value" style={t.accent ? { color: t.accent } : undefined}>
                      {t.value}
                    </div>
                  </article>
                ))}
              </div>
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
        .grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
        }
        .tile {
          padding: 1.5rem;
        }
        .tile-icon {
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
        }
        .tile-label {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--imperium-gold);
          opacity: 0.85;
          margin-bottom: 0.4rem;
        }
        .tile-value {
          font-size: 1.9rem;
          font-weight: 900;
          font-family: var(--font-mono);
          color: var(--text);
        }
      `}</style>
    </DashboardShell>
  );
}
