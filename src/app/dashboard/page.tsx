'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { apiFetch, formatAmount } from '@/lib/api';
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

  const denarius = balances?.denarius ?? 0;
  const prestige = profile?.prestige ?? 0;
  const playtimeHours = stats?.playtimeHours ?? 0;

  return (
    <div className="overview">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Imperium Dashboard</span>
            <h1>
              Ave, <span className="text-gradient-gold">{mc?.username ?? discord?.username}</span>
            </h1>
            <p>Your empire at a glance. The grind never sleeps.</p>
          </div>
          <div className="server-pill">
            <span className={`server-dot ${server?.online ? 'on' : 'off'}`} aria-hidden />
            <span className="server-state">{server?.online ? 'Realm Online' : 'Realm Offline'}</span>
            {server && (
              <span className="server-count-pill">
                {formatAmount(server.playerCount)} / {formatAmount(server.maxPlayers)}
              </span>
            )}
          </div>
        </div>
      </header>

      {error ? (
        <ErrorCard />
      ) : (
        <>
          {/* ───────────── RANK HERO + IDENTITY ───────────── */}
          <section className="hero-grid">
            <div className="card rank-hero" style={{ ['--rank-color' as string]: currentRank.color }}>
              <div className="rank-hero-glow" aria-hidden />
              <div className="rank-hero-top">
                <div className="rank-hero-label">Current Rank</div>
                <div className="rank-hero-mult">×{currentRank.multiplier.toFixed(1)} multiplier</div>
              </div>
              <div className="rank-numeral">{toRoman(rankId)}</div>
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
              {prestige ? <div className="rank-prestige">Prestige {prestige}</div> : null}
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
                  <span className="mc-name">{mc?.username ?? (mc?.uuid ? 'Linked' : 'Not linked')}</span>
                  <span className="mc-uuid">{mc?.uuid ?? 'Link your account to load game data'}</span>
                </div>
              </div>
              {discord && (
                <div className="discord-row">
                  <span className="discord-handle" title={discord.username}>
                    <Icon name="message" size={14} /> {discord.username}
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* ───────────── QUICK STATS ROW ───────────── */}
          <section className="block">
            <div className="block-head">
              <h2>Quick Stats</h2>
            </div>
            <div className="quick-stats-grid">
              <QuickStat
                icon="coins"
                label="Denarius Balance"
                value={formatAmount(denarius)}
                accent="#d4af37"
              />
              <QuickStat icon="crown" label="Current Rank" value={currentRank.roman} accent={currentRank.color} />
              <QuickStat icon="star" label="Prestige Tier" value={prestige ? String(prestige) : '—'} accent="#d39bff" />
              <QuickStat
                icon="clock"
                label="Playtime"
                value={playtimeHours ? `${formatAmount(playtimeHours)}h` : '—'}
                accent="#4adede"
              />
            </div>
          </section>

          {/* ───────────── DAILY REWARD + VOTING (two-up) ───────────── */}
          <section className="reward-vote-grid">
            <DailyRewardCard />
            <VotingCard />
          </section>

          {/* ───────────── RECENT ACTIVITY FEED ───────────── */}
          {/* The feed below is hardcoded sample data, not real user activity. */}
          <section className="block">
            <div className="block-head">
              <h2>Recent Activity <span className="preview-label">(Preview)</span></h2>
              <span className="block-sub">Last 10 events</span>
            </div>
            <div className="card activity-card">
              <ActivityFeed />
            </div>
          </section>

          {/* ───────────── BALANCES ───────────── */}
          <section className="block">
            <div className="block-head">
              <h2>Balances</h2>
              <Link href="/dashboard/balances" className="block-link">
                View all <Icon name="arrow-right" size={14} />
              </Link>
            </div>
            <div className="balances-grid">
              {CURRENCIES.map((cur) => (
                <Link
                  key={cur.key}
                  href="/dashboard/balances"
                  className="card card-hover balance-card"
                  style={{ ['--cur-color' as string]: cur.accent }}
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

          {/* ───────────── DETAILED STATS ───────────── */}
          <section className="block">
            <div className="block-head">
              <h2>Combat &amp; Grind</h2>
              <Link href="/dashboard/stats" className="block-link">
                Details <Icon name="arrow-right" size={14} />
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

          {/* ───────────── QUICK LINKS GRID ───────────── */}
          <section className="block">
            <div className="block-head">
              <h2>Quick Links</h2>
            </div>
            <div className="links-grid">
              <QuickLink href="/dashboard/crates" icon="gift" label="Crates" desc="Open chests for rewards" />
              <QuickLink href="/dashboard/balances" icon="coins" label="Bank" desc="Manage your treasury" />
              <QuickLink href="/dashboard/stats" icon="trending-up" label="Trade Exchange" desc="Marketplace rates" />
              <QuickLink href="/dashboard/cosmetics" icon="sparkles" label="Cosmetics" desc="Trails, hats & effects" />
              <QuickLink href="/dashboard/cosmetics" icon="users" label="Pets" desc="Companions & mounts" />
              <QuickLink href="/dashboard/stats" icon="pickaxe" label="Skills" desc="Mining & PvP mastery" />
            </div>
          </section>
        </>
      )}
    </div>
  );
}

/** Daily reward claim card — shows claimable state with a countdown-style CTA. */
// NOTE: This card uses hardcoded local state and is not yet wired to the
// backend. The reward values, streak, and "claimed" status below are
// illustrative only — claiming here does not grant anything server-side.
function DailyRewardCard() {
  // Demo state: claimable now. Backend wiring would set these.
  const [claimed, setClaimed] = useState(false);
  const claimable = !claimed;
  const streak = 12;

  return (
    <div className={`card reward-card ${claimable ? 'claimable' : 'claimed'}`}>
      <div className="reward-glow" aria-hidden />
      <div className="reward-head">
        <span className="reward-icon" aria-hidden>
          <Icon name="gift" size={26} />
        </span>
        <div className="reward-meta">
          <SectionLabel>Daily Tribute</SectionLabel>
          <div className="reward-streak">
            <Icon name="zap" size={13} /> {streak}-day streak
          </div>
        </div>
      </div>
      <div className="coming-soon-row">
        <span className="coming-soon-badge" title="Not yet functional">
          Coming Soon
        </span>
      </div>
      <div className="reward-body">
        {claimable ? (
          <>
            <p className="reward-text">
              Your daily tribute from the Senate awaits &mdash; <strong>2,500 Denarius</strong> +{' '}
              <strong>5 Auctoritas</strong>.
            </p>
            <button className="btn btn-gold btn-glow reward-btn" onClick={() => setClaimed(true)}>
              Claim Tribute
            </button>
          </>
        ) : (
          <>
            <p className="reward-text claimed-text">
              <Icon name="check" size={16} /> Tribute claimed. Return in <strong>14h 22m</strong>.
            </p>
            <div className="reward-next-bar">
              <div className="reward-next-fill" style={{ width: '40%' }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Voting status card — shows streak + the vote sites with claimed/available state. */
// NOTE: This card uses hardcoded local state and is not yet wired to the
// backend. The site list, streak, and claimed status below are illustrative
// only — the links do not currently go anywhere functional.
function VotingCard() {
  const voteSites = [
    { name: 'MineLists', claimed: true },
    { name: 'ServerPact', claimed: true },
    { name: 'Minecraft-MP', claimed: false },
    { name: 'TopG', claimed: false },
  ];
  const claimedCount = voteSites.filter((v) => v.claimed).length;
  const streak = 8;

  return (
    <div className="card vote-card">
      <div className="vote-head">
        <span className="vote-icon" aria-hidden>
          <Icon name="star" size={24} />
        </span>
        <div className="vote-meta">
          <SectionLabel>Senate Ballot</SectionLabel>
          <div className="vote-streak">
            <Icon name="zap" size={13} /> {streak}-day streak
          </div>
        </div>
        <div className="vote-count">
          <span className="vote-count-num">{claimedCount}/{voteSites.length}</span>
          <span className="vote-count-label">voted</span>
        </div>
      </div>
      <div className="vote-coming-soon-row">
        <span className="coming-soon-badge" title="Not yet functional">
          Coming Soon
        </span>
      </div>
      <div className="vote-sites">
        {voteSites.map((site) => (
          <a
            key={site.name}
            href="#"
            className={`vote-site ${site.claimed ? 'claimed' : 'available'}`}
          >
            <span className="vote-site-name">
              {site.claimed ? <Icon name="check" size={14} /> : <Icon name="arrow-right" size={14} />}
              {site.name}
            </span>
            <span className="vote-site-state">{site.claimed ? 'Claimed' : 'Vote'}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Recent activity feed — last 10 events with type-colored markers. */
function ActivityFeed() {
  const events: {
    type: 'rank' | 'purchase' | 'achievement' | 'combat' | 'vote';
    text: string;
    time: string;
  }[] = [
    { type: 'rank', text: 'Ranked up to Rank VI', time: '12m ago' },
    { type: 'purchase', text: 'Bought Vulcan\u2019s Forge enchantment', time: '47m ago' },
    { type: 'achievement', text: 'Unlocked the Fossor Maximus tag', time: '2h ago' },
    { type: 'combat', text: 'Defeated the Colosseum Champion', time: '3h ago' },
    { type: 'vote', text: 'Voted on Minecraft-MP (+250 Denarius)', time: '5h ago' },
    { type: 'rank', text: 'Reached Prestige 2', time: '8h ago' },
    { type: 'purchase', text: 'Opened a Praetorian\u2019s Vault crate', time: '11h ago' },
    { type: 'achievement', text: 'Mined 100,000 blocks lifetime', time: '1d ago' },
    { type: 'combat', text: 'Won 10 arena matches in a row', time: '1d ago' },
    { type: 'vote', text: 'Claimed daily voting streak reward', time: '2d ago' },
  ];

  return (
    <ul className="activity-list">
      {events.map((e, i) => (
        <li key={i} className={`activity-item type-${e.type}`}>
          <span className="activity-marker" aria-hidden />
          <span className="activity-text">{e.text}</span>
          <span className="activity-time">{e.time}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label">{children}</div>;
}

function QuickStat({
  icon,
  label,
  value,
  accent,
}: {
  icon: IconName;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <div className="card quick-stat" style={{ ['--stat-color' as string]: accent }}>
      <div className="quick-stat-icon" aria-hidden>
        <Icon name={icon} size={22} />
      </div>
      <div className="quick-stat-body">
        <span className="quick-stat-label">{label}</span>
        <span className="quick-stat-value">{value}</span>
      </div>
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
        <span className="ql-arrow" aria-hidden>
          <Icon name="arrow-right" size={15} />
        </span>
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
    </div>
  );
}

/**
 * Renders a plain <style> tag so this client component can use scoped CSS
 * without styled-jsx. All rules are prefixed with dashboard-specific class
 * names to avoid collisions with global primitives.
 */
function Styles() {
  return (
    <style dangerouslySetInnerHTML={{ __html: DASHBOARD_CSS }} />
  );
}

const DASHBOARD_CSS = `
/* ===================== PAGE HEADER ===================== */
.overview {
  /* keep dropdowns/menus above nothing; purely a container */
}
.page-header {
  margin-bottom: 2rem;
}
.page-header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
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

/* Server status pill (header right) */
.server-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.6);
  border: 1px solid var(--border);
  backdrop-filter: blur(8px);
  font-size: 0.85rem;
}
.server-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  flex-shrink: 0;
}
.server-dot.on {
  background: #10b981;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
  animation: pulse-green 2s infinite;
}
.server-dot.off { background: #6b6b5f; }
.server-state { font-weight: 700; }
.server-count-pill {
  font-family: var(--font-mono);
  color: var(--text-muted);
  padding-left: 0.6rem;
  border-left: 1px solid var(--border);
}
@keyframes pulse-green {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
  70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

/* ===================== HERO GRID ===================== */
.hero-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: 1.6fr 1fr;
  margin-bottom: 2.25rem;
}
.rank-hero {
  position: relative;
  padding: 1.75rem;
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  overflow: hidden;
}
.rank-hero-glow {
  position: absolute;
  top: -50%;
  right: -10%;
  width: 60%;
  height: 140%;
  background: radial-gradient(circle, color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 16%, transparent), transparent 65%);
  pointer-events: none;
}
.rank-hero > * { position: relative; z-index: 1; }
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
  letter-spacing: 0.12em;
}
.rank-hero-mult {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.rank-numeral {
  font-family: var(--font-display);
  font-size: clamp(3.5rem, 9vw, 5.5rem);
  font-weight: 900;
  line-height: 1;
  color: var(--rank-color, var(--imperium-gold));
  text-shadow: 0 6px 40px color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 35%, transparent);
}
.rank-progress { margin-top: 0.4rem; }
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
  box-shadow: 0 0 12px color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 50%, transparent);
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

/* Identity mini */
.identity-mini { padding: 1.5rem; }
.section-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--imperium-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  opacity: 0.9;
  margin-bottom: 0.5rem;
}
.mc-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.mc-avatar {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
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
.discord-row {
  margin-top: 1rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border);
}
.discord-handle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* ===================== BLOCK (shared) ===================== */
.block { margin-bottom: 2.25rem; }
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
.block-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--imperium-gold);
  font-size: 0.85rem;
  font-weight: 600;
  transition: var(--transition);
}
.block-link:hover {
  color: var(--imperium-gold-light);
  gap: 0.5rem;
}

/* ===================== QUICK STATS ROW ===================== */
.quick-stats-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}
.quick-stat {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.35rem 1.4rem;
  border-top: 2px solid var(--stat-color, var(--imperium-gold));
  transition: var(--transition);
}
.quick-stat:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.7);
}
.quick-stat-icon {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 20%, transparent), color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 40%, transparent);
  color: var(--stat-color, var(--imperium-gold));
}
.quick-stat-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.quick-stat-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
.quick-stat-value {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text);
  line-height: 1.2;
}

/* ===================== DAILY REWARD + VOTING ===================== */
.reward-vote-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 2.25rem;
}
.reward-card {
  position: relative;
  padding: 1.5rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
}
.reward-card.claimable {
  border-color: var(--border-strong);
  box-shadow: 0 0 40px -14px rgba(212, 175, 55, 0.4), 0 0 0 1px rgba(212, 175, 55, 0.18);
}
.reward-glow {
  position: absolute;
  top: -40%;
  right: -10%;
  width: 50%;
  height: 120%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.16), transparent 65%);
  pointer-events: none;
}
.reward-card > * { position: relative; z-index: 1; }
.reward-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1rem;
}
.reward-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.25), rgba(184, 146, 61, 0.1));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
}
.reward-meta { display: flex; flex-direction: column; }
.reward-streak {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: var(--imperium-gold-light);
  font-weight: 600;
}
.reward-text {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.reward-text strong { color: var(--imperium-marble); }
.claimed-text {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: #6ee7b7;
}
.reward-btn { width: 100%; }
.reward-next-bar {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}
.reward-next-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--imperium-gold-dark), var(--imperium-gold-light));
}
/* "Coming Soon" badge shared by the not-yet-functional reward/vote cards */
.coming-soon-row { margin-bottom: 1rem; }
.coming-soon-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--imperium-gold-light);
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.35);
  white-space: nowrap;
}
.preview-label {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  vertical-align: middle;
}

/* Vote card */
.vote-card { padding: 1.5rem; border-top: 2px solid #b06bd6; }
.vote-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.1rem;
}
.vote-coming-soon-row { margin-bottom: 1rem; }
.vote-icon {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(176, 107, 214, 0.25), rgba(176, 107, 214, 0.08));
  border: 1px solid rgba(176, 107, 214, 0.4);
  color: #d39bff;
}
.vote-meta { display: flex; flex-direction: column; flex: 1; }
.vote-streak {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: #d39bff;
  font-weight: 600;
}
.vote-count { text-align: right; }
.vote-count-num {
  display: block;
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--text);
}
.vote-count-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
.vote-sites { display: flex; flex-direction: column; gap: 0.5rem; }
.vote-site {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.65rem 0.9rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: rgba(10, 10, 10, 0.4);
  font-size: 0.85rem;
  transition: var(--transition);
}
.vote-site:hover {
  border-color: var(--border-strong);
  transform: translateX(3px);
}
.vote-site-name {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-weight: 600;
  color: var(--text);
}
.vote-site.claimed .vote-site-name { color: var(--text-muted); }
.vote-site-state {
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.vote-site.available .vote-site-state { color: var(--imperium-gold-light); }
.vote-site.claimed .vote-site-state { color: #6ee7b7; }

/* ===================== ACTIVITY FEED ===================== */
.activity-card { padding: 0.5rem; }
.activity-list {
  list-style: none;
  display: flex;
  flex-direction: column;
}
.activity-item {
  display: grid;
  grid-template-columns: 14px 1fr auto;
  align-items: center;
  gap: 0.85rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.06);
  transition: background var(--transition);
}
.activity-item:last-child { border-bottom: none; }
.activity-item:hover { background: rgba(212, 175, 55, 0.04); }
.activity-marker {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--act-color, var(--imperium-gold));
  box-shadow: 0 0 8px color-mix(in srgb, var(--act-color, var(--imperium-gold)) 50%, transparent);
}
.activity-item.type-rank { --act-color: #f5e1a4; }
.activity-item.type-purchase { --act-color: #d4af37; }
.activity-item.type-achievement { --act-color: #b06bd6; }
.activity-item.type-combat { --act-color: #e0533a; }
.activity-item.type-vote { --act-color: #4adede; }
.activity-text {
  color: var(--text);
  font-size: 0.9rem;
}
.activity-time {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--text-dim);
  white-space: nowrap;
}

/* ===================== BALANCES ===================== */
.balances-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}
.balance-card {
  border-top: 2px solid var(--cur-color, var(--imperium-gold));
  padding: 1.35rem;
  text-decoration: none;
}
.balance-icon {
  font-size: 1.5rem;
  margin-bottom: 0.35rem;
  color: var(--cur-color, var(--imperium-gold));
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

/* ===================== STATS TILES ===================== */
.stats-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
}
.stat-tile { padding: 1.35rem; }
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

/* ===================== QUICK LINKS GRID ===================== */
.links-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
}
.quick-link {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.35rem;
  text-decoration: none;
  overflow: hidden;
}
.quick-link::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
  opacity: 0.5;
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
  color: var(--imperium-gold);
}
.ql-label {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--imperium-gold);
  flex: 1;
}
.ql-arrow {
  color: var(--text-dim);
  transition: var(--transition);
}
.quick-link:hover .ql-arrow {
  color: var(--imperium-gold);
  transform: translateX(3px);
}
.ql-desc {
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* ===================== ERROR CARD ===================== */
.error-card {
  border-color: rgba(239, 68, 68, 0.4);
  text-align: center;
  padding: 2.5rem;
}
.error-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}
.error-card h3 {
  color: var(--imperium-gold);
  margin-bottom: 0.5rem;
}
.error-card p {
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* ===================== RESPONSIVE ===================== */
@media (max-width: 860px) {
  .hero-grid { grid-template-columns: 1fr; }
  .reward-vote-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .activity-item {
    grid-template-columns: 12px 1fr;
    gap: 0.6rem;
  }
  .activity-time { grid-column: 2; font-size: 0.72rem; }
}
`;
