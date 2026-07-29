'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon } from '@/components/ui';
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

export default function LegionPage() {
  return (
    <DashboardShell>
      <LegionView />
    </DashboardShell>
  );
}

function LegionView() {
  const { user } = useAuth();
  const me = user?.minecraft?.username ?? user?.discord.username ?? 'You';
  const [inLegion] = useState(true);
  // For the "not in a legion" demo, flip to: const [inLegion] = useState(false);

  if (!inLegion) {
    return (
      <div className="legion">
        <header className="page-header">
          <h1>Legion</h1>
          <p>Join or found a legion to share Civitas, climb ranks, and earn weekly payouts.</p>
        </header>
        <div className="card prompt">
          <div className="prompt-glyph" aria-hidden><Icon name="shield" size={36} /></div>
          <h2>You are not in a legion</h2>
          <p>
            Legions are player-run groups that pool Civitas into a shared bank, compete on the
            leaderboards, and split a weekly payout among members.
          </p>
          <div className="prompt-actions">
            <button className="btn btn-gold">Create a Legion</button>
            <button className="btn btn-outline">Browse Legions</button>
          </div>
        </div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  const legion = DEMO_LEGION;
  const myMember = legion.members.find((m) => m.name.toLowerCase() === me.toLowerCase()) ?? legion.members[0];
  const onlineCount = legion.members.filter((m) => m.online).length;
  const totalContribution = legion.members.reduce((s, m) => s + m.contribution, 0);

  return (
    <div className="legion">
      <header className="page-header">
        <h1>Legion</h1>
        <p>Your legion overview, members, and weekly Civitas payouts.</p>
      </header>

      {/* Legion banner */}
      <div className="card banner">
        <div className="banner-crest" aria-hidden>{legion.tag}</div>
        <div className="banner-info">
          <div className="banner-tag">Legion Rank #{legion.rank}</div>
          <h2 className="banner-name">{legion.name}</h2>
          <div className="banner-meta">
            <span>Lv. {legion.level}</span>
            <span className="dot-sep">·</span>
            <span>{legion.members.length} members</span>
            <span className="dot-sep">·</span>
            <span className="online-count">{onlineCount} online</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="stat-row">
        <div className="card stat-block">
          <div className="stat-label">Bank Balance</div>
          <div className="stat-value civitas">
            <span className="icon">⎈</span> {formatAmount(legion.bankCivitas)}
          </div>
          <div className="stat-sub">Civitas</div>
        </div>
        <div className="card stat-block">
          <div className="stat-label">Weekly Payout</div>
          <div className="stat-value">
            <span className="icon">⎈</span> {formatAmount(legion.weeklyPayout)}
          </div>
          <div className="stat-sub">In {legion.nextPayoutDays} days</div>
        </div>
        <div className="card stat-block">
          <div className="stat-label">Your Contribution</div>
          <div className="stat-value">
            <span className="icon">⎈</span> {formatAmount(myMember.contribution)}
          </div>
          <div className="stat-sub">
            {((myMember.contribution / totalContribution) * 100).toFixed(1)}% of total
          </div>
        </div>
      </div>

      {/* Member list */}
      <section className="members">
        <div className="members-head">
          <h2>Members</h2>
          <span className="chip">{legion.members.length} total</span>
        </div>
        <div className="table-wrap">
          <table className="table-roman">
            <thead>
              <tr>
                <th>Member</th>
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
                    <span className="role-badge" style={{ color: ROLE_COLOR[m.role], borderColor: `${ROLE_COLOR[m.role]}66` }}>
                      {m.role}
                    </span>
                  </td>
                  <td className="rank-cell">Rank {m.rank}</td>
                  <td style={{ textAlign: 'right' }} className="contrib-cell">
                    <span className="icon">⎈</span> {formatAmount(m.contribution)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <style jsx>{styles}</style>
    </div>
  );
}

const styles = `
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

  .banner {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    padding: 1.6rem;
    margin-bottom: 1.25rem;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.08), transparent 70%);
  }
  .banner-crest {
    width: 76px;
    height: 76px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    border-radius: var(--radius-lg);
    font-family: var(--font-display);
    font-size: 1.6rem;
    font-weight: 900;
    color: var(--imperium-gold);
    background: rgba(212, 175, 55, 0.1);
    border: 1px solid var(--border-strong);
  }
  .banner-tag {
    font-size: 0.78rem;
    color: var(--imperium-gold-light);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .banner-name {
    font-size: clamp(1.4rem, 3vw, 1.9rem);
    font-weight: 900;
    margin: 0.2rem 0;
  }
  .banner-meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.88rem;
    color: var(--text-muted);
    flex-wrap: wrap;
  }
  .dot-sep { color: var(--text-dim); }
  .online-count { color: #6ee7b7; }

  .stat-row {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
    margin-bottom: 1.75rem;
  }
  .stat-block {
    padding: 1.4rem;
  }
  .stat-label {
    font-family: var(--font-display);
    font-size: 0.72rem;
    color: var(--imperium-gold);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 0.5rem;
  }
  .stat-value {
    font-size: 1.7rem;
    font-weight: 800;
    font-family: var(--font-mono);
    color: var(--text);
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }
  .stat-value.civitas { color: #4ecdc4; }
  .stat-value .icon { font-size: 1.2rem; }
  .stat-sub {
    font-size: 0.78rem;
    color: var(--text-muted);
    margin-top: 0.3rem;
  }

  .members-head {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }
  .members-head h2 {
    font-size: 1.3rem;
    font-weight: 800;
  }
  .status-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 0.55rem;
    vertical-align: middle;
  }
  .status-dot.on { background: #10b981; }
  .status-dot.off { background: #4b5563; }
  .role-badge {
    padding: 0.2rem 0.65rem;
    border-radius: 999px;
    border: 1px solid;
    font-size: 0.74rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .rank-cell { font-family: var(--font-mono); color: var(--text-muted); }
  .contrib-cell { font-family: var(--font-mono); }
  .contrib-cell .icon { color: #4ecdc4; }
  .is-me {
    background: rgba(212, 175, 55, 0.08) !important;
  }
  .me-tag {
    margin-left: 0.5rem;
    font-size: 0.7rem;
    font-weight: 700;
    color: var(--imperium-gold);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .prompt {
    padding: 2.5rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.6rem;
  }
  .prompt-glyph {
    font-size: 3rem;
  }
  .prompt h2 {
    font-size: 1.6rem;
    font-weight: 900;
  }
  .prompt p {
    color: var(--text-muted);
    max-width: 480px;
    line-height: 1.7;
    margin-bottom: 0.5rem;
  }
  .prompt-actions {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    justify-content: center;
  }
`;
