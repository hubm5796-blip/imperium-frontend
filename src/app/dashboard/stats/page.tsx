'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { theme } from '@/utils/theme';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerStats } from '@/lib/types';

const c = theme.colors;

function computeKdr(s: PlayerStats): string {
  if (typeof s.kdr === 'number' && Number.isFinite(s.kdr)) return s.kdr.toFixed(2);
  if (s.deaths > 0) return (s.kills / s.deaths).toFixed(2);
  if (s.kills > 0) return s.kills.toFixed(2);
  return '0.00';
}

export default function StatsPage() {
  return (
    <DashboardShell>
      <div>
        <header style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 900, color: c.gold, marginBottom: '0.25rem' }}>
            Statistics
          </h1>
          <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Your grind across the empire, by the numbers.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerStats>('/api/player/stats')}>
          {(data) => {
            const s = data as PlayerStats;
            return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
              <Stat label="Blocks mined" value={formatAmount(s.blocksMined)} icon="⛏" />
              <Stat label="Playtime" value={`${formatAmount(s.playtimeHours)}h`} icon="⌛" />
              <Stat label="Kills" value={formatAmount(s.kills)} icon="⚔" accent={c.burgundy} />
              <Stat label="Deaths" value={formatAmount(s.deaths)} icon="💀" />
              <Stat label="K/D Ratio" value={computeKdr(s)} icon="⚖" accent={c.gold} />
              {typeof s.mobsKilled === 'number' && <Stat label="Mobs killed" value={formatAmount(s.mobsKilled)} icon="🗡" />}
              {typeof s.fishCaught === 'number' && <Stat label="Fish caught" value={formatAmount(s.fishCaught)} icon="🎣" />}
            </div>
            );
          }}
        </AsyncCard>
      </div>
    </DashboardShell>
  );
}

function Stat({ label, value, icon, accent }: { label: string; value: string; icon: string; accent?: string }) {
  return (
    <div style={{ backgroundColor: c.darkCharcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '1.5rem' }}>
      <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }} aria-hidden>{icon}</div>
      <div style={{ fontSize: '0.7rem', color: c.gold, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.85, marginBottom: '0.4rem' }}>{label}</div>
      <div style={{ fontSize: '1.8rem', fontWeight: 900, color: accent ?? c.cream, fontFamily: theme.fonts.mono }}>{value}</div>
    </div>
  );
}
