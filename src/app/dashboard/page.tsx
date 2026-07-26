'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { apiFetch, formatAmount, discordAvatarUrl } from '@/lib/api';
import type { PlayerProfile, PlayerBalances, PlayerStats } from '@/lib/types';
import { CURRENCIES, toRoman } from '@/lib/gamedata';

const c = theme.colors;

export default function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardOverview />
    </DashboardShell>
  );
}

function DashboardOverview() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [balances, setBalances] = useState<PlayerBalances | null>(null);
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [p, b, s] = await Promise.all([
          apiFetch<PlayerProfile>('/api/player/profile'),
          apiFetch<PlayerBalances>('/api/player/balances'),
          apiFetch<PlayerStats>('/api/player/stats'),
        ]);
        if (cancelled) return;
        setProfile(p);
        setBalances(b);
        setStats(s);
        setError(false);
      } catch {
        if (!cancelled) setError(true);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
  const mc = user?.minecraft;

  return (
    <div>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: 'clamp(1.75rem, 5vw, 2.5rem)', fontWeight: 900, color: c.gold, marginBottom: '0.25rem' }}>
          Ave, {mc?.username ?? discord?.username}
        </h1>
        <p style={{ color: c.cream, opacity: 0.75, fontSize: '0.95rem' }}>Your Imperium account overview</p>
      </header>

      {error ? (
        <ErrorCard />
      ) : (
        <>
          {/* Rank + identity card */}
          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
            <div style={cardStyle}>
              <SectionLabel>Rank</SectionLabel>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem' }}>
                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold, fontFamily: theme.fonts.serif }}>
                  {profile ? toRoman(profile.rank) : '—'}
                </span>
                {profile?.prestige ? (
                  <span style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7 }}>Prestige {profile.prestige}</span>
                ) : null}
              </div>
              <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.6, marginTop: '0.5rem' }}>
                {profile?.faction ? `Faction: ${profile.faction}` : 'Grind onward to ascend'}
              </p>
            </div>

            <div style={cardStyle}>
              <SectionLabel>Minecraft</SectionLabel>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`https://mc-heads.net/avatar/${mc?.uuid ?? mc?.username}/64`} alt={mc?.username} style={{ width: '40px', height: '40px', borderRadius: theme.radius.sm }} />
                ) : null}
                <span style={{ fontSize: '1.2rem', fontWeight: 700, color: c.cream }}>{mc?.username ?? '—'}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.55, marginTop: '0.5rem', fontFamily: theme.fonts.mono, wordBreak: 'break-all' }}>
                {mc?.uuid}
              </p>
            </div>

            <div style={cardStyle}>
              <SectionLabel>Playtime</SectionLabel>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: c.cream, fontFamily: theme.fonts.mono }}>
                {stats ? `${formatAmount(stats.playtimeHours)}h` : '—'}
              </div>
              <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.6, marginTop: '0.5rem' }}>Time in the empire</p>
            </div>
          </section>

          {/* Balance summary */}
          <section style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, margin: 0 }}>Balances</h2>
              <Link href="/dashboard/balances" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>View all →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
              {CURRENCIES.map((cur) => (
                <div key={cur.key} style={{ ...cardStyle, borderTop: `2px solid ${cur.accent}` }}>
                  <div style={{ fontSize: '1.4rem' }} aria-hidden>{cur.icon}</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: c.cream, fontFamily: theme.fonts.mono, marginTop: '0.25rem' }}>
                    {balances ? formatAmount(balances[cur.key]) : '—'}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.7 }}>{cur.name}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick stats */}
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, margin: 0 }}>Quick stats</h2>
              <Link href="/dashboard/stats" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>Details →</Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
              <StatTile label="Blocks mined" value={stats ? formatAmount(stats.blocksMined) : '—'} />
              <StatTile label="Kills" value={stats ? formatAmount(stats.kills) : '—'} />
              <StatTile label="Deaths" value={stats ? formatAmount(stats.deaths) : '—'} />
              <StatTile
                label="KDR"
                value={
                  stats && typeof stats.kdr === 'number'
                    ? stats.kdr.toFixed(2)
                    : stats && stats.deaths
                    ? (stats.kills / stats.deaths).toFixed(2)
                    : '—'
                }
              />
            </div>
          </section>
        </>
      )}
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div style={cardStyle}>
      <SectionLabel>{label}</SectionLabel>
      <div style={{ fontSize: '1.6rem', fontWeight: 800, color: c.cream, fontFamily: theme.fonts.mono }}>{value}</div>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: '0.75rem', fontWeight: 600, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', opacity: 0.85 }}>{children}</div>;
}

function ErrorCard() {
  return (
    <div style={{ ...cardStyle, borderColor: `${c.status.error}55`, textAlign: 'center' }}>
      <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }} aria-hidden>⚠</div>
      <h3 style={{ color: c.gold, marginBottom: '0.5rem' }}>Could not load your data</h3>
      <p style={{ color: c.cream, opacity: 0.8, fontSize: '0.9rem' }}>
        We couldn&apos;t reach the game server. Please try again shortly.
      </p>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  backgroundColor: c.charcoal,
  border: `1px solid ${c.border}`,
  borderRadius: theme.radius.lg,
  padding: '1.5rem',
};
