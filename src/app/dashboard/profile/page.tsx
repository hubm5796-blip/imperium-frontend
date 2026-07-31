'use client';

import { useEffect, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Reveal from '@/components/Reveal';
import { Icon, type IconName } from '@/components/ui';
import { apiFetch, formatAmount } from '@/lib/api';
import type { PlayerProfile, PlayerStats } from '@/lib/types';
import { PROGRESSION, toRoman } from '@/lib/gamedata';

export default function ProfilePage() {
  return (
    <DashboardShell>
      <ProfileView />
    </DashboardShell>
  );
}

interface ProfileExtras {
  totalEarned: number;
  storyChapters: number;
  storyTotal: number;
  petsOwned: number;
  petsTotal: number;
  achievementsEarned: number;
  achievementsTotal: number;
  joinedAt: string | null;
}

// Demo progression figures until the full profile API is live. The profile
// payload carries rank/prestige/faction; the richer counts below are static
// placeholders that match the spec (50 chapters, 52 pets, 194 achievements).
const DEMO_EXTRAS: ProfileExtras = {
  totalEarned: 48200000,
  storyChapters: 38,
  storyTotal: 50,
  petsOwned: 41,
  petsTotal: 52,
  achievementsEarned: 167,
  achievementsTotal: 194,
  joinedAt: '2023-06-14T00:00:00.000Z',
};

const FACTIONS = [
  { key: 'senate', name: 'The Senate', rep: 8400, max: 10000, tier: 'Exalted' },
  { key: 'legion', name: 'Imperial Legion', rep: 6200, max: 10000, tier: 'Revered' },
  { key: 'colosseum', name: 'Colosseum Gladiators', rep: 9100, max: 10000, tier: 'Exalted' },
  { key: 'merchants', name: "Marcus's Merchants", rep: 3100, max: 10000, tier: 'Honored' },
  { key: 'temple', name: 'Temple of Jupiter', rep: 5400, max: 10000, tier: 'Honored' },
  { key: 'thieves', name: 'Cloaca Thieves Guild', rep: 1200, max: 10000, tier: 'Friendly' },
  { key: 'scholars', name: 'Alexandrian Scholars', rep: 4700, max: 10000, tier: 'Honored' },
  { key: 'cult', name: 'Cult of Mithras', rep: 800, max: 10000, tier: 'Neutral' },
] as const;

const TIER_COLOR: Record<string, string> = {
  Exalted: '#f5e1a4',
  Revered: '#e8c563',
  Honored: '#d4af37',
  Friendly: '#9aa0a6',
  Neutral: '#6b6b5f',
};

function ProfileView() {
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const [p, s] = await Promise.allSettled([
          apiFetch<PlayerProfile>('/api/player/profile'),
          apiFetch<PlayerStats>('/api/player/stats'),
        ]);
        if (cancelled) return;
        if (p.status === 'fulfilled') setProfile(p.value);
        if (s.status === 'fulfilled') setStats(s.value);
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

  const extras = DEMO_EXTRAS;
  const username = profile?.username ?? 'Unknown Citizen';
  const uuid = profile?.uuid ?? '—';
  const rankId = profile?.rank ?? 1;
  const rankInfo = PROGRESSION[Math.min(Math.max(rankId - 1, 0), PROGRESSION.length - 1)];
  const prestige = profile?.prestige ?? 0;

  const kdr =
    stats && typeof stats.kdr === 'number'
      ? stats.kdr.toFixed(2)
      : stats && stats.deaths
      ? (stats.kills / stats.deaths).toFixed(2)
      : stats && stats.kills
      ? stats.kills.toFixed(2)
      : '0.00';

  const joinedAt = profile?.joinedAt ?? extras.joinedAt;
  const daysPlayed = joinedAt
    ? Math.max(0, Math.floor((Date.now() - new Date(joinedAt).getTime()) / 86_400_000))
    : 0;

  if (error) {
    return (
      <div className="profile">
        <Styles />
        <div className="card error-card">
          <div className="error-icon" aria-hidden>
            <Icon name="alert" size={32} />
          </div>
          <h3>Profile not found</h3>
          <p>We couldn&apos;t load your citizen record. The realm may still be waking.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile">
      <Styles />

      <header className="page-header">
        <span className="eyebrow">Citizen Record</span>
        <h1>
          The Chronicle of <span className="text-gradient-gold">{username}</span>
        </h1>
        <p>The full dossier of your rise through the empire.</p>
      </header>

      {/* ───────────── HERO BANNER ───────────── */}
      <Reveal className="hero-banner" style={{ ['--rank-color' as string]: rankInfo.color }}>
        <div className="hero-glow" aria-hidden />
        <div className="hero-banner-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://mc-heads.net/avatar/${uuid}/${128}`}
            alt={username}
            className="hero-avatar"
          />
          <div className="hero-meta">
            <div className="hero-name-row">
              <h2 className="hero-name">{username}</h2>
              {profile?.faction ? <span className="faction-chip">{profile.faction}</span> : null}
            </div>
            <div className="hero-badges">
              <span
                className="badge rank-badge"
                style={{ color: rankInfo.color, borderColor: rankInfo.color }}
              >
                <span className="badge-numeral" style={{ color: rankInfo.color }}>
                  {toRoman(rankId)}
                </span>
                Rank {toRoman(rankId)}
              </span>
              <span className="badge prestige-badge">
                <Icon name="star" size={13} /> Prestige {prestige}
              </span>
              <span className="badge days-badge">
                <Icon name="clock" size={13} /> {formatAmount(daysPlayed)} days served
              </span>
            </div>
            <p className="hero-uuid">{uuid}</p>
          </div>
        </div>
      </Reveal>

      {/* ───────────── STAT BREAKDOWN ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Statistical Record</h2>
          <span className="block-sub">Full breakdown</span>
        </div>
        <div className="stat-grid">
          <StatTile icon="clock" label="Playtime" value={stats ? `${formatAmount(stats.playtimeHours)}h` : '—'} accent="#4adede" />
          <StatTile icon="pickaxe" label="Blocks Mined" value={stats ? formatAmount(stats.blocksMined) : '—'} accent="#d4af37" />
          <StatTile icon="coins" label="Total Earned" value={formatAmount(extras.totalEarned)} accent="#d4af37" />
          <StatTile icon="swords" label="PvP KDR" value={kdr} accent="#e0533a" />
          <StatTile icon="crosshair" label="Kills" value={stats ? formatAmount(stats.kills) : '—'} accent="#e0533a" />
          <StatTile icon="skull" label="Deaths" value={stats ? formatAmount(stats.deaths) : '—'} accent="#9aa0a6" />
        </div>
      </section>

      {/* ───────────── PROGRESS TRACKS ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Progression</h2>
        </div>
        <div className="progress-grid">
          <ProgressTrack
            icon="scroll"
            label="Story Chapters"
            value={extras.storyChapters}
            total={extras.storyTotal}
            accent="#d4af37"
          />
          <ProgressTrack
            icon="users"
            label="Pet Collection"
            value={extras.petsOwned}
            total={extras.petsTotal}
            accent="#b06bd6"
          />
          <ProgressTrack
            icon="trophy"
            label="Achievements"
            value={extras.achievementsEarned}
            total={extras.achievementsTotal}
            accent="#4adede"
          />
        </div>
      </section>

      {/* ───────────── FACTION STANDINGS ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Faction Standings</h2>
          <span className="block-sub">8 factions · reputation tiers</span>
        </div>
        <div className="card factions-card">
          {FACTIONS.map((f, i) => {
            const pct = Math.round((f.rep / f.max) * 100);
            const tierColor = TIER_COLOR[f.tier] ?? '#d4af37';
            return (
              <Reveal
                key={f.key}
                className="faction-row"
                delay={i * 40}
                style={{ ['--tier-color' as string]: tierColor }}
              >
                <div className="faction-left">
                  <span className="faction-name">{f.name}</span>
                  <span className="faction-tier">{f.tier}</span>
                </div>
                <div className="faction-right">
                  <div className="faction-bar">
                    <div
                      className="faction-fill"
                      style={{ width: `${pct}%`, background: tierColor }}
                    />
                  </div>
                  <span className="faction-rep">{formatAmount(f.rep)}</span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ───────────── ENLISTMENT ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Enlistment</h2>
        </div>
        <div className="enlist-grid">
          <InfoTile
            icon="landmark"
            label="Joined the Empire"
            value={joinedAt ? new Date(joinedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
          />
          <InfoTile icon="clock" label="Days Served" value={`${formatAmount(daysPlayed)} days`} />
          <InfoTile icon="crown" label="Current Rank" value={`Rank ${toRoman(rankId)}`} />
          <InfoTile icon="star" label="Prestige Tier" value={prestige ? String(prestige) : '—'} />
        </div>
      </section>
    </div>
  );
}

function StatTile({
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
    <Reveal className="card stat-tile" style={{ ['--stat-color' as string]: accent }}>
      <div className="stat-icon" aria-hidden>
        <Icon name={icon} size={20} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color: accent }}>
        {value}
      </div>
    </Reveal>
  );
}

function ProgressTrack({
  icon,
  label,
  value,
  total,
  accent,
}: {
  icon: IconName;
  label: string;
  value: number;
  total: number;
  accent: string;
}) {
  const pct = Math.min(100, Math.round((value / total) * 100));
  return (
    <Reveal className="card progress-track" style={{ ['--track-color' as string]: accent }}>
      <div className="progress-top">
        <span className="progress-icon" aria-hidden>
          <Icon name={icon} size={20} />
        </span>
        <span className="progress-label">{label}</span>
        <span className="progress-count">
          {formatAmount(value)} / {formatAmount(total)}
        </span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-pct">{pct}% complete</div>
    </Reveal>
  );
}

function InfoTile({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <Reveal className="card info-tile">
      <div className="info-icon" aria-hidden>
        <Icon name={icon} size={20} />
      </div>
      <div className="info-label">{label}</div>
      <div className="info-value">{value}</div>
    </Reveal>
  );
}

/** Scoped <style> — matches the dashboard page's Styles() pattern. */
function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: PROFILE_CSS }} />;
}

const PROFILE_CSS = `
.profile {
  /* container only */
}
.page-header {
  margin-bottom: 2rem;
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

/* ─── HERO BANNER ─── */
.hero-banner {
  position: relative;
  padding: 1.75rem;
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
  border-radius: var(--radius-lg);
  background: var(--bg-card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
  overflow: hidden;
  margin-bottom: 2.25rem;
}
.hero-glow {
  position: absolute;
  top: -50%;
  right: -10%;
  width: 55%;
  height: 140%;
  background: radial-gradient(circle, color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 16%, transparent), transparent 65%);
  pointer-events: none;
}
.hero-banner-inner {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.hero-avatar {
  width: 128px;
  height: 128px;
  border-radius: var(--radius-md);
  border: 2px solid var(--rank-color, var(--imperium-gold));
  box-shadow: 0 0 30px color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 35%, transparent);
  flex-shrink: 0;
}
.hero-meta {
  min-width: 0;
  flex: 1;
}
.hero-name-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.hero-name {
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  font-weight: 900;
  color: var(--imperium-marble);
}
.faction-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  background: rgba(212, 175, 55, 0.12);
  color: var(--imperium-gold-light);
  border: 1px solid var(--border-strong);
}
.hero-badges {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin: 0.75rem 0;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  border: 1px solid;
  background: rgba(10, 10, 10, 0.5);
}
.rank-badge {
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-color: var(--rank-color, var(--imperium-gold));
}
.badge-numeral {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 900;
}
.prestige-badge {
  background: rgba(176, 107, 214, 0.15);
  color: #d39bff;
  border-color: rgba(176, 107, 214, 0.4);
}
.days-badge {
  background: rgba(74, 222, 222, 0.12);
  color: #4adede;
  border-color: rgba(74, 222, 222, 0.35);
}
.hero-uuid {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-dim);
  word-break: break-all;
}

/* ─── BLOCK (shared header) ─── */
.block {
  margin-bottom: 2.25rem;
}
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

/* ─── STAT GRID ─── */
.stat-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
}
.stat-tile {
  padding: 1.35rem;
  border-top: 2px solid var(--stat-color, var(--imperium-gold));
}
.stat-icon {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 20%, transparent), color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 6%, transparent));
  border: 1px solid color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 40%, transparent);
  color: var(--stat-color, var(--imperium-gold));
  margin-bottom: 0.6rem;
}
.stat-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}
.stat-value {
  font-family: var(--font-mono);
  font-size: 1.6rem;
  font-weight: 800;
  line-height: 1.1;
}

/* ─── PROGRESS TRACKS ─── */
.progress-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
}
.progress-track {
  padding: 1.4rem;
  border-top: 2px solid var(--track-color, var(--imperium-gold));
}
.progress-top {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.85rem;
}
.progress-icon {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--track-color, var(--imperium-gold)) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--track-color, var(--imperium-gold)) 35%, transparent);
  color: var(--track-color, var(--imperium-gold));
  flex-shrink: 0;
}
.progress-label {
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--imperium-gold);
  flex: 1;
}
.progress-count {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 0.9rem;
  color: var(--imperium-marble);
}
.progress-bar {
  height: 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
  margin-bottom: 0.5rem;
}
.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--track-color, var(--imperium-gold)), color-mix(in srgb, var(--track-color, var(--imperium-gold)) 60%, white));
  box-shadow: 0 0 12px color-mix(in srgb, var(--track-color, var(--imperium-gold)) 50%, transparent);
  transition: width 700ms var(--ease);
}
.progress-pct {
  font-size: 0.74rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
  text-align: right;
}

/* ─── FACTIONS ─── */
.factions-card {
  padding: 0.5rem;
}
.faction-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.8rem 1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.06);
  transition: background var(--transition);
}
.faction-row:last-child {
  border-bottom: none;
}
.faction-row:hover {
  background: rgba(212, 175, 55, 0.04);
}
.faction-left {
  display: flex;
  flex-direction: column;
  min-width: 180px;
}
.faction-name {
  font-weight: 700;
  color: var(--imperium-marble);
  font-size: 0.95rem;
}
.faction-tier {
  font-size: 0.74rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  color: var(--tier-color, var(--imperium-gold));
}
.faction-right {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex: 1;
  max-width: 60%;
}
.faction-bar {
  height: 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
  flex: 1;
}
.faction-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 700ms var(--ease);
  box-shadow: 0 0 8px color-mix(in srgb, var(--tier-color, var(--imperium-gold)) 50%, transparent);
}
.faction-rep {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--text-muted);
  min-width: 64px;
  text-align: right;
}

/* ─── ENLISTMENT INFO ─── */
.enlist-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
}
.info-tile {
  padding: 1.35rem;
}
.info-icon {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
  margin-bottom: 0.6rem;
}
.info-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
}
.info-value {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--imperium-marble);
}

/* ─── ERROR ─── */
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

/* ─── RESPONSIVE ─── */
@media (max-width: 600px) {
  .hero-banner-inner {
    flex-direction: column;
    text-align: center;
  }
  .hero-name-row,
  .hero-badges {
    justify-content: center;
  }
  .faction-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  .faction-right {
    width: 100%;
    max-width: 100%;
  }
  .faction-left {
    min-width: 0;
  }
}
`;
