'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { theme } from '@/utils/theme';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerBalances } from '@/lib/types';
import { CURRENCIES } from '@/lib/gamedata';

const c = theme.colors;

export default function BalancesPage() {
  return (
    <DashboardShell>
      <div>
        <header style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 900, color: c.gold, marginBottom: '0.25rem' }}>
            Balances
          </h1>
          <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>The four currencies of the empire.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerBalances>('/api/player/balances')}>
          {(data) => {
            const b = data as PlayerBalances;
            return (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              {CURRENCIES.map((cur) => (
                <div
                  key={cur.key}
                  style={{
                    backgroundColor: c.darkCharcoal,
                    border: `1px solid ${c.border}`,
                    borderTop: `3px solid ${cur.accent}`,
                    borderRadius: theme.radius.lg,
                    padding: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '1.6rem' }} aria-hidden>{cur.icon}</span>
                    <span style={{ fontSize: '1.05rem', fontWeight: 700, color: cur.accent }}>{cur.name}</span>
                  </div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 900, color: c.cream, fontFamily: theme.fonts.mono, marginBottom: '0.5rem' }}>
                    {formatAmount(b[cur.key])}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.65, lineHeight: 1.5, margin: 0 }}>
                    {cur.description}
                  </p>
                </div>
              ))}
            </div>
            );
          }}
        </AsyncCard>
      </div>
    </DashboardShell>
  );
}
