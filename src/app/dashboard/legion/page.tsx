'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, type IconName } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';
import { formatAmount } from '@/lib/api';

interface LegionMember {
  name: string;
  role: 'Leader' | 'Officer' | 'Elite' | 'Member';
  rank: number;
  contribution: number;
  online: boolean;
}

// Demo legion data (static until the legion API is live).
const DEMO_LEGION = {
  name: 'Legio XIII Gemina',
  tag: 'XIII',
  rank: 4,
  level: 12,
  bankCivitas: 18450,
  weeklyPayout: 2500,
  nextPayoutDays: 3,
  members: [
    { name: 'CaesarAugustus', role: 'Leader' as const, rank: 10, contribution: 48200, online: true },
    { name: 'MarcusAurelius', role: 'Officer' as const, rank: 9, contribution: 31100, online: true },
    { name: 'TrajanOptimus', role: 'Officer' as const, rank: 8, contribution: 27800, online: false },
    { name: 'Hadrianus', role: 'Elite' as const, rank: 7, contribution: 19400, online: true },
    { name: 'ScipioAfricanus', role: 'Elite' as const, rank: 6, contribution: 15600, online: false },
    { name: 'CiceroOrator', role: 'Member' as const, rank: 5, contribution: 9200, online: true },
    { name: 'PompeiusMagnus', role: 'Member' as const, rank: 4, contribution: 6100, online: false },
  ] as LegionMember[],
};

const ROLE_COLOR: Record<LegionMember['role'], string> = {
  Leader: '#f5a623',
  Officer: '#b06bd6',
  Elite: '#4adede',
  Member: '#9aa0a6',
};

// Demo projects + upgrades + warps.
const PROJECTS: { name: string; progress: number; status: 'complete' | 'progress' }[] = [
  { name: 'Aqueduct of Latium', progress: 100, status: 'complete' },
  { name: 'Castra Praetoria', progress: 72, status: 'progress' },
  { name: 'Temple of Mars', progress: 45, status: 'progress' },
  { name: 'Via Appia Extension', progress: 100, status: 'complete' },
];

const UPGRADES: { name: string; level: number; max: number; desc: string }[] = [
  { name: 'Bank Capacity', level: 7, max: 10, desc: 'Increases the legion vault ceiling.' },
  { name: 'Payout Multiplier', level: 5, max: 10, desc: 'Boosts weekly Civitas distributions.' },
  { name: 'Member Slots', level: 4, max: 8, desc: 'Allows more legionnaires to enlist.' },
];

const WARPS: { name: string; desc: string; icon: IconName }[] = [
  { name: 'Castra', desc: 'Legion stronghold', icon: 'shield' },
  { name: 'Forum', desc: 'Trade & gathering', icon: 'landmark' },
  { name: 'Arenam', desc: 'Training grounds', icon: 'swords' },
];

export default function LegionPage() {
  return (
    <DashboardShell>
      <LegionView />
    </DashboardShell>
  );
}

function LegionView() {
  const { user } = useAuth();
  const me = user?.minecraft?.username ?? user?.discord?.username ?? 'You';
  const [inLegion] = useState(true);

  if (!inLegion) {
    return (
      <div className="legion">
        <Styles />

        <header className="page-header">
          <div className="page-header-top">
            <div>
              <span className="eyebrow">Legio</span>
              <h1>
                Find Your <span className="text-gradient-gold">Legion</span>
              </h1>
              <p>Join or found a legion to share Civitas, climb ranks, and earn weekly payouts.</p>
            </div>
          </div>
        </header>

        <Reveal className="card prompt">
          <div className="prompt-glyph" aria-hidden>
            <Icon name="shield" size={40} />
          </div>
          <h2>You march alone</h2>
          <p>
            Legions are player-run cohorts that pool Civitas into a shared bank, compete on the
            leaderboards, and split a weekly payout among members. Enlist with an existing legion
            or raise your own standard.
          </p>
          <div className="prompt-actions">
            <button className="btn btn-gold btn-glow">Found a Legion</button>
            <button className="btn btn-outline">Browse Legions</button>
          </div>
        </Reveal>
      </div>
    );
  }

  const legion = DEMO_LEGION;
  const myMember = legion.members.find((m) => m.name.toLowerCase() === me.toLowerCase()) ?? legion.members[0];
  const onlineCount = legion.members.filter((m) => m.online).length;
  const totalContribution = legion.members.reduce((s, m) => s + m.contribution, 0);
  const completedProjects = PROJECTS.filter((p) => p.status === 'complete').length;

  return (
    <div className="legion">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Legio</span>
            <h1>
              The <span className="text-gradient-gold">{legion.name}</span>
            </h1>
            <p>Your legion overview, members, and weekly Civitas payouts.</p>
          </div>
          <div className="rank-pill">
            <span className="rank-pill-label">Empire Rank</span>
            <span className="rank-pill-num">#{legion.rank}</span>
          </div>
        </div>
      </header>

      {/* Legion banner + identity */}
      <section className="block">
        <Reveal className="card banner">
          <div className="banner-glow" aria-hidden />
          <div className="banner-crest" aria-hidden>{legion.tag}</div>
          <div className="banner-info">
            <div className="banner-level">Level {legion.level}</div>
            <div className="banner-meta">
              <span className="bm-item"><Icon name="users" size={14} /> {legion.members.length} members</span>
              <span className="bm-item online"><span className="bm-dot on" /> {onlineCount} online</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Stats row */}
      <section className="block">
        <div className="stat-row">
          <Reveal className="card stat-block" style={{ ['--stat-color' as string]: '#3e7cb1' } as React.CSSProperties}>
            <div className="stat-icon-sm" aria-hidden><Icon name="coins" size={18} /></div>
            <div className="stat-label">Bank Balance</div>
            <div className="stat-value">{formatAmount(legion.bankCivitas)}</div>
            <div className="stat-sub">Civitas</div>
          </Reveal>
          <Reveal className="card stat-block" delay={80} style={{ ['--stat-color' as string]: 'var(--imperium-gold)' } as React.CSSProperties}>
            <div className="stat-icon-sm" aria-hidden><Icon name="star" size={18} /></div>
            <div className="stat-label">Weekly Payout</div>
            <div className="stat-value">{formatAmount(legion.weeklyPayout)}</div>
            <div className="stat-sub">In {legion.nextPayoutDays} days</div>
          </Reveal>
          <Reveal className="card stat-block" delay={160} style={{ ['--stat-color' as string]: '#b06bd6' } as React.CSSProperties}>
            <div className="stat-icon-sm" aria-hidden><Icon name="trophy" size={18} /></div>
            <div className="stat-label">Your Contribution</div>
            <div className="stat-value">{formatAmount(myMember.contribution)}</div>
            <div className="stat-sub">
              {((myMember.contribution / totalContribution) * 100).toFixed(1)}% of total
            </div>
          </Reveal>
        </div>
      </section>

      {/* Members */}
      <section className="block">
        <div className="block-head">
          <h2>Roster</h2>
          <span className="block-sub">{legion.members.length} legionnaires</span>
        </div>
        <Reveal className="table-wrap">
          <table className="table-roman">
            <thead>
              <tr>
                <th>Legionnaire</th>
                <th>Role</th>
                <th>Rank</th>
                <th style={{ textAlign: 'right' }}>Contribution</th>
              </tr>
            </thead>
            <tbody>
              {legion.members.map((m) => (
                <tr key={m.name} className={m.name === myMember.name ? 'is-me' : ''}>
                  <td>
                    <span className={`status-dot ${m.online ? 'on' : 'off'}`} aria-hidden />
                    {m.name}
                    {m.name === myMember.name && <span className="me-tag">You</span>}
                  </td>
                  <td>
                    <span className="role-badge" style={{ color: ROLE_COLOR[m.role], borderColor: `${ROLE_COLOR[m.role]}66`, background: `${ROLE_COLOR[m.role]}14` }}>
                      {m.role}
                    </span>
                  </td>
                  <td className="rank-cell">Rank {m.rank}</td>
                  <td style={{ textAlign: 'right' }} className="contrib-cell">
                    {formatAmount(m.contribution)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Projects + Upgrades */}
      <section className="block duo-grid">
        <div className="sub-block">
          <div className="block-head">
            <h2>Projects</h2>
            <span className="block-sub">{completedProjects}/{PROJECTS.length} complete</span>
          </div>
          <div className="projects-list">
            {PROJECTS.map((p, i) => (
              <Reveal key={p.name} delay={Math.min(i * 60, 240)} className="card project-card">
                <div className="project-top">
                  <span className="project-name">{p.name}</span>
                  <span className={`project-status ${p.status}`}>
                    {p.status === 'complete' ? (
                      <><Icon name="check" size={13} /> Built</>
                    ) : (
                      <>{p.progress}%</>
                    )}
                  </span>
                </div>
                <div className="project-track">
                  <div
                    className={`project-fill ${p.status}`}
                    style={{ width: `${p.progress}%` }}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="sub-block">
          <div className="block-head">
            <h2>Upgrades</h2>
            <span className="block-sub">{UPGRADES.length} tracks</span>
          </div>
          <div className="upgrades-list">
            {UPGRADES.map((u, i) => (
              <Reveal key={u.name} delay={Math.min(i * 60, 240)} className="card upgrade-card">
                <div className="upgrade-top">
                  <div>
                    <div className="upgrade-name">{u.name}</div>
                    <div className="upgrade-desc">{u.desc}</div>
                  </div>
                  <span className="upgrade-level">
                    Lv {u.level}<span className="upgrade-max">/{u.max}</span>
                  </span>
                </div>
                <div className="upgrade-dots">
                  {Array.from({ length: u.max }).map((_, d) => (
                    <span key={d} className={`upgrade-dot ${d < u.level ? 'filled' : ''}`} />
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Warps */}
      <section className="block">
        <div className="block-head">
          <h2>Legion Warps</h2>
          <span className="block-sub">Quick travel</span>
        </div>
        <div className="warps-grid">
          {WARPS.map((w, i) => (
            <Reveal
              key={w.name}
              delay={Math.min(i * 70, 210)}
              className="card card-hover warp-card"
            >
              <span className="warp-icon" aria-hidden>
                <Icon name={w.icon} size={20} />
              </span>
              <div className="warp-meta">
                <div className="warp-name">{w.name}</div>
                <div className="warp-desc">{w.desc}</div>
              </div>
              <span className="warp-arrow" aria-hidden>
                <Icon name="arrow-right" size={16} />
              </span>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: LEGION_CSS }} />;
}

const LEGION_CSS = `
/* ===================== PAGE HEADER ===================== */
.legion .page-header { margin-bottom: 2rem; }
.legion .page-header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.legion .page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.legion .page-header p { color: var(--text-muted); font-size: 0.95rem; }

.rank-pill {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  padding: 0.6rem 1.1rem;
  border-radius: var(--radius-md);
  background: rgba(18, 18, 18, 0.6);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(8px);
}
.rank-pill-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}
.rank-pill-num {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.2rem;
  color: var(--imperium-gold);
}

/* ===================== BLOCK ===================== */
.legion .block { margin-bottom: 2.25rem; }
.block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.block-head h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
.block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ===================== BANNER ===================== */
.banner {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.6rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
}
.banner-glow {
  position: absolute;
  top: -50%;
  right: -10%;
  width: 50%;
  height: 140%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.12), transparent 65%);
  pointer-events: none;
}
.banner > * { position: relative; z-index: 1; }
.banner-crest {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-lg);
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 900;
  color: var(--imperium-gold);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.2), rgba(184, 146, 61, 0.08));
  border: 1px solid var(--border-strong);
  text-shadow: 0 0 20px rgba(212, 175, 55, 0.4);
}
.banner-info { flex: 1; }
.banner-level {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--imperium-gold-light);
  margin-bottom: 0.4rem;
}
.banner-meta { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
.bm-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
  color: var(--text-muted);
}
.bm-item.online { color: #6ee7b7; }
.bm-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.bm-dot.on {
  background: #10b981;
  box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
  animation: pulse-green 2s infinite;
}
@keyframes pulse-green {
  0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
  70% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
  100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
}

/* ===================== STATS ===================== */
.stat-row {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}
.stat-block {
  padding: 1.4rem;
  border-top: 2px solid var(--stat-color, var(--imperium-gold));
}
.stat-icon-sm {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--stat-color, var(--imperium-gold)) 40%, transparent);
  color: var(--stat-color, var(--imperium-gold));
  margin-bottom: 0.7rem;
}
.stat-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  color: var(--imperium-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.3rem;
}
.stat-value {
  font-size: 1.7rem;
  font-weight: 800;
  font-family: var(--font-mono);
  color: var(--text);
  line-height: 1.1;
}
.stat-sub { font-size: 0.78rem; color: var(--text-muted); margin-top: 0.3rem; }

/* ===================== ROSTER TABLE ===================== */
.status-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 0.55rem;
  vertical-align: middle;
}
.status-dot.on { background: #10b981; box-shadow: 0 0 6px rgba(16, 185, 129, 0.6); }
.status-dot.off { background: #4b5563; }
.role-badge {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  border: 1px solid;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.rank-cell { font-family: var(--font-mono); color: var(--text-muted); }
.contrib-cell { font-family: var(--font-mono); color: var(--text); }
.is-me { background: rgba(212, 175, 55, 0.08) !important; }
.me-tag {
  margin-left: 0.5rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--imperium-gold);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* ===================== DUO GRID (projects + upgrades) ===================== */
.duo-grid {
  display: grid;
  gap: 2.25rem;
  grid-template-columns: 1fr 1fr;
}
.sub-block { min-width: 0; }
.projects-list, .upgrades-list { display: flex; flex-direction: column; gap: 0.75rem; }

.project-card { padding: 1.1rem 1.25rem; }
.project-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.6rem;
  gap: 0.5rem;
}
.project-name { font-weight: 600; color: var(--text); font-size: 0.95rem; }
.project-status {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}
.project-status.complete { color: #6ee7b7; }
.project-status.progress { color: var(--imperium-gold-light); }
.project-track {
  height: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}
.project-fill {
  height: 100%;
  border-radius: 999px;
}
.project-fill.complete { background: linear-gradient(90deg, #10b981, #34d399); }
.project-fill.progress { background: linear-gradient(90deg, var(--imperium-gold-dark), var(--imperium-gold-light)); }

.upgrade-card { padding: 1.1rem 1.25rem; }
.upgrade-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.7rem;
  gap: 0.75rem;
}
.upgrade-name { font-weight: 600; color: var(--text); font-size: 0.95rem; }
.upgrade-desc { font-size: 0.8rem; color: var(--text-muted); margin-top: 0.15rem; }
.upgrade-level {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1rem;
  color: var(--imperium-gold);
  white-space: nowrap;
}
.upgrade-max { color: var(--text-dim); font-weight: 600; }
.upgrade-dots { display: flex; gap: 4px; }
.upgrade-dot {
  flex: 1;
  height: 6px;
  border-radius: 3px;
  background: rgba(255, 255, 255, 0.06);
}
.upgrade-dot.filled {
  background: linear-gradient(90deg, var(--imperium-gold-dark), var(--imperium-gold-light));
  box-shadow: 0 0 6px rgba(212, 175, 55, 0.4);
}

/* ===================== WARPS ===================== */
.warps-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
}
.warp-card {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 1.2rem;
}
.warp-icon {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.08);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
}
.warp-meta { flex: 1; min-width: 0; }
.warp-name { font-family: var(--font-display); font-weight: 700; color: var(--text); }
.warp-desc { font-size: 0.8rem; color: var(--text-muted); }
.warp-arrow { color: var(--text-dim); transition: var(--transition); }
.warp-card:hover .warp-arrow { color: var(--imperium-gold); transform: translateX(3px); }

/* ===================== PROMPT (no legion) ===================== */
.prompt {
  padding: 3rem 2.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
}
.prompt-glyph {
  width: 80px;
  height: 80px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.2), rgba(184, 146, 61, 0.08));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
  margin-bottom: 0.5rem;
}
.prompt h2 { font-family: var(--font-display); font-size: 1.7rem; font-weight: 900; }
.prompt p {
  color: var(--text-muted);
  max-width: 500px;
  line-height: 1.7;
  margin-bottom: 0.6rem;
}
.prompt-actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 0.5rem;
}

/* ===================== RESPONSIVE ===================== */
@media (max-width: 860px) {
  .duo-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .banner { flex-direction: column; text-align: center; align-items: center; }
  .banner-meta { justify-content: center; }
}
`;
