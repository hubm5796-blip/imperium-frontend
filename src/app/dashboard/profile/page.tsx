'use client';

import DashboardShell from '@/components/dashboard/DashboardShell';
import AsyncCard from '@/components/dashboard/AsyncCard';
import { theme } from '@/utils/theme';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerProfile } from '@/lib/types';
import { toRoman, ERAS } from '@/lib/gamedata';

const c = theme.colors;

export default function ProfilePage() {
  return (
    <DashboardShell>
      <div>
        <header style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2rem)', fontWeight: 900, color: c.gold, marginBottom: '0.25rem' }}>
            Player Profile
          </h1>
          <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Your full Imperium identity and standing.</p>
        </header>

        <AsyncCard load={() => apiFetch<PlayerProfile>('/api/player/profile')}>
          {(data) => {
            const p = data as PlayerProfile;
            return (
            <div>
              {/* Hero row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://mc-heads.net/avatar/${p.uuid}/${p.username}/96`}
                  alt={p.username}
                  style={{ width: '72px', height: '72px', borderRadius: theme.radius.md }}
                />
                <div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: c.cream }}>{p.username}</div>
                  <div style={{ fontFamily: theme.fonts.mono, fontSize: '0.8rem', color: c.cream, opacity: 0.6, wordBreak: 'break-all' }}>{p.uuid}</div>
                </div>
                <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: c.gold, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.85 }}>Rank</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold, fontFamily: theme.fonts.serif, lineHeight: 1 }}>
                    {toRoman(p.rank)}
                  </div>
                </div>
              </div>

              {/* Attribute grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                <Field label="Rank (numeric)" value={`${p.rank} / 25`} />
                <Field label="Rank (Roman)" value={toRoman(p.rank)} accent={c.gold} />
                <Field label="Prestige" value={formatAmount(p.prestige)} />
                <Field label="Faction" value={p.faction ?? 'Unaligned'} />
                <Field label="Joined" value={p.joinedAt ? new Date(p.joinedAt).toLocaleDateString() : '—'} />
                <Field
                  label="Era"
                  value={ERAS[Math.min(p.prestige, ERAS.length - 1)]?.name ?? 'Early Republic'}
                />
              </div>
            </div>
            );
          }}
        </AsyncCard>
      </div>
    </DashboardShell>
  );
}

function Field({ label, value, accent }: { label: string; value: string; accent?: string }) {
  return (
    <div style={{ backgroundColor: c.darkCharcoal, borderRadius: theme.radius.md, padding: '1rem', border: `1px solid ${c.border}` }}>
      <div style={{ fontSize: '0.7rem', color: c.gold, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.85, marginBottom: '0.4rem' }}>{label}</div>
      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: accent ?? c.cream }}>{value}</div>
    </div>
  );
}
