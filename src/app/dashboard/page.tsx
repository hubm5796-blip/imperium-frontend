'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { apiFetch, formatAmount, discordAvatarUrl } from '@/lib/api';
import type { PlayerProfile, PlayerBalances, PlayerStats } from '@/lib/types';
import { CURRENCIES, toRoman, PROGRESSION } from '@/lib/gamedata';

interface ServerStatus {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
}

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
  const [server, setServer] = useState<ServerStatus | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [p, b, s, sv] = await Promise.allSettled([
          apiFetch<PlayerProfile>('/api/player/profile'),
          apiFetch<PlayerBalances>('/api/player/balances'),
          apiFetch<PlayerStats>('/api/player/stats'),
          apiFetch<ServerStatus>('/api/server/status'),
        ]);
        if (cancelled) return;
        if (p.status === 'fulfilled') setProfile(p.value);
        if (b.status === 'fulfilled') setBalances(b.value);
        if (s.status === 'fulfilled') setStats(s.value);
        if (sv.status === 'fulfilled') setServer(sv.value);
        // Only treat as a hard error if the profile itself failed.
        if (p.status === 'rejected') setError(true);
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

  // Rank progression math (clamped to the I–X ladder).
  const rankId = profile?.rank ?? 1;
  const currentRank = PROGRESSION[Math.min(Math.max(rankId - 1, 0), PROGRESSION.length - 1)];
  const nextRank = PROGRESSION[Math.min(rankId, PROGRESSION.length - 1)];
  const isMaxRank = rankId >= PROGRESSION.length;
  const rankProgress = isMaxRank ? 100 : Math.round(((rankId - 1) / (PROGRESSION.length - 1)) * 100);

  const kdr =
    stats && typeof stats.kdr === 'number'
      ? stats.kdr.toFixed(2)
      : stats && stats.deaths
      ? (stats.kills / stats.deaths).toFixed(2)
      : stats && stats.kills
      ? stats.kills.toFixed(2)
      : '0.00';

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
          {/* Rank + identity hero */}
          <section className="hero-grid">
            <div className="card rank-hero" style={{ borderColor: `${currentRank.color}55` }}>
              <div className="rank-hero-top">
                <div className="rank-hero-label">Current Rank</div>
                <div className="rank-hero-mult">×{currentRank.multiplier.toFixed(1)} multiplier</div>
              </div>
              <div className="rank-numeral" style={{ color: currentRank.color }}>
                {toRoman(rankId)}
              </div>
              <div className="rank-progress">
                <div className="rank-progress-track">
                  <div
                    className="rank-progress-fill"
                    style={{
                      width: `${rankProgress}%`,
                      background: `linear-gradient(90deg, ${currentRank.color}, ${nextRank.color})`,
                    }}
                  />
                </div>
                <div className="rank-progress-meta">
                  <span>Rank {currentRank.roman}</span>
                  <span>{isMaxRank ? 'Max rank reached' : `Next: Rank ${nextRank.roman}`}</span>
                </div>
              </div>
              {profile?.prestige ? (
                <div className="rank-prestige">Prestige {profile.prestige}</div>
              ) : null}
            </div>

            <div className="card identity-mini">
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
                    <Icon name="link" size={24} />
                  </div>
                )}
                <div className="mc-meta">
                  <span className="mc-name">{mc?.username ?? 'Not linked'}</span>
                  <span className="mc-uuid">{mc?.uuid ?? 'Link your account to load game data'}</span>
                </div>
              </div>
            </div>

            {/* Server status widget */}
            <div className={`card server-card ${server?.online ? 'online' : 'offline'}`}>
              <SectionLabel>Server Status</SectionLabel>
              <div className="server-row">
                <span className={`server-dot ${server?.online ? 'on' : 'off'}`} aria-hidden />
                <span className="server-state">{server?.online ? 'Online' : 'Offline'}</span>
              </div>
              <div className="server-count">
                {server ? `${formatAmount(server.playerCount)} / ${formatAmount(server.maxPlayers)}` : '—'}
              </div>
              <p className="server-sub">Players online</p>
            </div>
          </section>

          {/* Currency cards */}
          <section className="block">
            <div className="block-head">
              <h2>Balances</h2>
              <Link href="/dashboard/balances" className="block-link">
                View all →
              </Link>
            </div>
            <div className="balances-grid">
              {CURRENCIES.map((cur) => (
                <Link
                  key={cur.key}
                  href="/dashboard/balances"
                  className="card card-hover balance-card"
                  style={{ borderTopColor: cur.accent }}
                >
                  <div className="balance-icon" aria-hidden>
                    {cur.icon}
                  </div>
                  <div className="balance-value">
                    {balances ? formatAmount(balances[cur.key]) : '—'}
                  </div>
                  <div className="balance-name">{cur.name}</div>
                </Link>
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
              <StatTile label="Blocks mined" value={stats ? formatAmount(stats.blocksMined) : '—'} icon="pickaxe" />
              <StatTile label="Playtime" value={stats ? `${formatAmount(stats.playtimeHours)}h` : '—'} icon="clock" />
              <StatTile label="PVP KDR" value={stats ? kdr : '—'} icon="swords" accent="var(--imperium-gold)" />
              <StatTile
                label="Kills / Deaths"
                value={stats ? `${formatAmount(stats.kills)} / ${formatAmount(stats.deaths)}` : '—'}
                icon="skull"
              />
            </div>
          </section>

          {/* Quick links */}
          <section className="block">
            <div className="block-head">
              <h2>Quick links</h2>
            </div>
            <div className="links-grid">
              <QuickLink href="/dashboard/cosmetics" icon="sparkles" label="Cosmetics" desc="Equip trails, hats & effects" />
              <QuickLink href="/dashboard/crates" icon="gift" label="Crates" desc="Open chests for rewards" />
              <QuickLink href="/dashboard/tags" icon="tag" label="Tags" desc="Customize your chat tag" />
              <QuickLink href="/dashboard/legion" icon="shield" label="Legion" desc="Your legion & payouts" />
              <QuickLink href="/dashboard/leaderboards" icon="trophy" label="Leaderboards" desc="See where you rank" />
              <QuickLink href="/dashboard/settings" icon="settings" label="Settings" desc="Account preferences" />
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

        .hero-grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: 1.4fr 1fr 1fr;
          margin-bottom: 2rem;
        }
        .rank-hero {
          padding: 1.6rem;
          border-top: 2px solid var(--imperium-gold);
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .rank-hero-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
        }
        .rank-hero-label {
          font-family: var(--font-display);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--imperium-gold);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }
        .rank-hero-mult {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .rank-numeral {
          font-family: var(--font-display);
          font-size: clamp(3rem, 8vw, 4.5rem);
          font-weight: 900;
          line-height: 1;
          text-shadow: 0 6px 30px rgba(0, 0, 0, 0.5);
        }
        .rank-progress {
          margin-top: 0.4rem;
        }
        .rank-progress-track {
          height: 8px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          overflow: hidden;
        }
        .rank-progress-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 700ms var(--ease);
        }
        .rank-progress-meta {
          display: flex;
          justify-content: space-between;
          margin-top: 0.5rem;
          font-size: 0.78rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
        .rank-prestige {
          display: inline-flex;
          align-self: flex-start;
          padding: 0.25rem 0.7rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          background: rgba(176, 107, 214, 0.15);
          color: #d39bff;
          border: 1px solid rgba(176, 107, 214, 0.4);
        }

        .identity-mini {
          padding: 1.4rem;
        }
        .mc-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.4rem;
        }
        .mc-avatar {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          flex-shrink: 0;
        }
        .mc-avatar-fallback {
          display: grid;
          place-items: center;
          color: var(--text-dim);
          font-size: 1.3rem;
        }
        .mc-meta {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .mc-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text);
        }
        .mc-uuid {
          font-size: 0.72rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
          word-break: break-all;
        }

        .server-card {
          padding: 1.4rem;
        }
        .server-card.online {
          border-top: 2px solid #10b981;
        }
        .server-card.offline {
          border-top: 2px solid #6b6b5f;
        }
        .server-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.4rem;
        }
        .server-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          position: relative;
        }
        .server-dot.on {
          background: #10b981;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
          animation: pulse-green 2s infinite;
        }
        .server-dot.off {
          background: #6b6b5f;
        }
        .server-state {
          font-weight: 700;
          font-size: 0.95rem;
        }
        .server-card.online .server-state {
          color: #6ee7b7;
        }
        .server-card.offline .server-state {
          color: var(--text-muted);
        }
        .server-count {
          font-size: 1.6rem;
          font-weight: 800;
          font-family: var(--font-mono);
          margin-top: 0.4rem;
        }
        .server-sub {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        @keyframes pulse-green {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
          70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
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
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
        }
        .balance-card {
          border-top: 2px solid var(--imperium-gold);
          padding: 1.35rem;
          text-decoration: none;
        }
        .balance-icon {
          font-size: 1.5rem;
          margin-bottom: 0.35rem;
        }
        .balance-value {
          font-size: 1.4rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--text);
        }
        .balance-name {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
        }

        .stats-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
        }

        .links-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
        }
        .quick-link {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1.35rem;
          text-decoration: none;
        }
        .ql-top {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }
        .ql-icon {
          font-size: 1.3rem;
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid var(--border);
        }
        .ql-label {
          font-family: var(--font-display);
          font-weight: 700;
          color: var(--imperium-gold);
        }
        .ql-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
        }

        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }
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

function StatTile({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string;
  icon: IconName;
  accent?: string;
}) {
  return (
    <div className="card stat-tile">
      <div className="stat-icon" aria-hidden>
        <Icon name={icon} size={20} />
      </div>
      <SectionLabel>{label}</SectionLabel>
      <div className="stat-value" style={accent ? { color: accent } : undefined}>
        {value}
      </div>
      <style jsx>{`
        .stat-tile {
          padding: 1.35rem;
        }
        .stat-icon {
          margin-bottom: 0.4rem;
          color: var(--imperium-gold);
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 800;
          font-family: var(--font-mono);
          color: var(--text);
          margin-top: 0.15rem;
        }
      `}</style>
    </div>
  );
}

function QuickLink({ href, icon, label, desc }: { href: string; icon: IconName; label: string; desc: string }) {
  return (
    <Link href={href} className="card card-hover quick-link">
      <div className="ql-top">
        <span className="ql-icon" aria-hidden>
          <Icon name={icon} size={18} />
        </span>
        <span className="ql-label">{label}</span>
      </div>
      <span className="ql-desc">{desc}</span>
    </Link>
  );
}

function ErrorCard() {
  return (
    <div className="card error-card">
      <div className="error-icon" aria-hidden>
        <Icon name="alert" size={32} />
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
