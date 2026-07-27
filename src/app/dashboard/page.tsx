'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { apiFetch, formatAmount, discordAvatarUrl } from '@/lib/api';
import type { PlayerProfile, PlayerBalances, PlayerStats } from '@/lib/types';
import { CURRENCIES, toRoman } from '@/lib/gamedata';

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
    <div className="overview">
      <header className="page-header">
        <h1>Ave, {mc?.username ?? discord?.username}</h1>
        <p>Your Imperium account at a glance.</p>
      </header>

      {error ? (
        <ErrorCard />
      ) : (
        <>
          {/* Identity row */}
          <section className="identity-grid">
            <div className="card identity-card rank-card">
              <SectionLabel>Rank</SectionLabel>
              <div className="rank-row">
                <span className="rank-numeral">{profile ? toRoman(profile.rank) : '—'}</span>
                {profile?.prestige ? (
                  <span className="rank-prestige">Prestige {profile.prestige}</span>
                ) : null}
              </div>
              <p className="rank-sub">{profile?.faction ? `Faction · ${profile.faction}` : 'Grind onward to ascend'}</p>
            </div>

            <div className="card identity-card">
              <SectionLabel>Minecraft</SectionLabel>
              <div className="mc-row">
                {mc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={`https://mc-heads.net/avatar/${mc.uuid ?? mc.username}/64`}
                    alt={mc.username}
                    className="mc-avatar"
                  />
                ) : (
                  <div className="mc-avatar mc-avatar-fallback" aria-hidden>
                    {avatarUrl ? '' : '⛓'}
                  </div>
                )}
                <span className="mc-name">{mc?.username ?? 'Not linked'}</span>
              </div>
              <p className="mc-uuid">{mc?.uuid}</p>
            </div>

            <div className="card identity-card">
              <SectionLabel>Playtime</SectionLabel>
              <div className="playtime-value">
                {stats ? `${formatAmount(stats.playtimeHours)}h` : '—'}
              </div>
              <p className="rank-sub">Time in the empire</p>
            </div>
          </section>

          {/* Balances */}
          <section className="block">
            <div className="block-head">
              <h2>Balances</h2>
              <Link href="/dashboard/balances" className="block-link">
                View all →
              </Link>
            </div>
            <div className="balances-grid">
              {CURRENCIES.map((cur) => (
                <div key={cur.key} className="card balance-card" style={{ borderTopColor: cur.accent }}>
                  <div className="balance-icon" aria-hidden>
                    {cur.icon}
                  </div>
                  <div className="balance-value">
                    {balances ? formatAmount(balances[cur.key]) : '—'}
                  </div>
                  <div className="balance-name">{cur.name}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick stats */}
          <section className="block">
            <div className="block-head">
              <h2>Quick stats</h2>
              <Link href="/dashboard/stats" className="block-link">
                Details →
              </Link>
            </div>
            <div className="stats-grid">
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

      <style jsx>{`
        .page-header {
          margin-bottom: 1.75rem;
        }
        .page-header h1 {
          font-size: clamp(1.6rem, 4vw, 2.25rem);
          font-weight: 900;
        }
        .page-header p {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-top: 0.25rem;
        }
        .identity-grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          margin-bottom: 2rem;
        }
        .identity-card {
          padding: 1.5rem;
        }
        .rank-card {
          border-top: 2px solid var(--imperium-gold);
        }
        .rank-row {
          display: flex;
          align-items: baseline;
          gap: 0.6rem;
          margin-top: 0.25rem;
        }
        .rank-numeral {
          font-family: var(--font-display);
          font-size: 2.5rem;
          font-weight: 900;
          color: var(--imperium-gold);
          line-height: 1;
        }
        .rank-prestige {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .rank-sub {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: 0.6rem;
        }
        .mc-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.25rem;
        }
        .mc-avatar {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
        }
        .mc-avatar-fallback {
          display: grid;
          place-items: center;
          color: var(--text-dim);
        }
        .mc-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text);
        }
        .mc-uuid {
          font-size: 0.72rem;
          color: var(--text-dim);
          margin-top: 0.6rem;
          font-family: var(--font-mono);
          word-break: break-all;
        }
        .playtime-value {
          font-size: 2rem;
          font-weight: 900;
          font-family: var(--font-mono);
          color: var(--text);
          margin-top: 0.25rem;
        }
        .block {
          margin-bottom: 2rem;
        }
        .block-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 1rem;
        }
        .block-head h2 {
          font-size: 1.25rem;
          font-weight: 700;
        }
        .block-link {
          color: var(--imperium-gold);
          font-size: 0.85rem;
          font-weight: 600;
          transition: var(--transition);
        }
        .block-link:hover {
          color: var(--imperium-gold-light);
        }
        .balances-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
        }
        .balance-card {
          border-top: 2px solid var(--imperium-gold);
          padding: 1.35rem;
        }
        .balance-icon {
          font-size: 1.4rem;
          margin-bottom: 0.35rem;
        }
        .balance-value {
          font-size: 1.2rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--text);
        }
        .balance-name {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .stats-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
        }
        :global(.stat-tile) {
          padding: 1.35rem;
        }
        :global(.stat-value) {
          font-size: 1.6rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--text);
          margin-top: 0.25rem;
        }
      `}</style>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      {children}
      <style jsx>{`
        .section-label {
          font-family: var(--font-display);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--imperium-gold);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.9;
          margin-bottom: 0.4rem;
        }
      `}</style>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="card stat-tile">
      <SectionLabel>{label}</SectionLabel>
      <div className="stat-value">{value}</div>
    </div>
  );
}

function ErrorCard() {
  return (
    <div className="card error-card">
      <div className="error-icon" aria-hidden>
        ⚠
      </div>
      <h3>Could not load your data</h3>
      <p>The game server isn&apos;t reachable yet. Check back once the realm has launched.</p>
      <style jsx>{`
        .error-card {
          border-color: rgba(239, 68, 68, 0.4);
          text-align: center;
          padding: 2.5rem;
        }
        .error-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }
        h3 {
          color: var(--imperium-gold);
          margin-bottom: 0.5rem;
        }
        p {
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}</style>
    </div>
  );
}
