'use client';

import { useCallback, useEffect, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, type IconName } from '@/components/ui';
import { apiFetch, formatAmount } from '@/lib/api';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';

interface LegionData {
  legion: {
    name: string;
    displayName: string | null;
    level: number;
    ownerUuid: string;
    xp: number;
    maxMembers: number;
  } | null;
  members: Array<{
    uuid: string;
    username: string | null;
    role: string;
  }>;
}

const ROLE_COLOR: Record<string, string> = {
  LEADER: '#f5a623',
  OFFICER: '#b06bd6',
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
  const me = user?.minecraft?.username ?? 'You';
  const [legionData, setLegionData] = useState<LegionData | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [showFoundModal, setShowFoundModal] = useState(false);
  const [legionName, setLegionName] = useState('');
  const [founding, setFounding] = useState(false);
  const [showLeaveConfirm, setShowLeaveConfirm] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState('');
  const [inviting, setInviting] = useState(false);

  const load = useCallback(() => {
    apiFetch<LegionData>('/api/player/legion')
      .then((data) => { setLegionData(data); setLoaded(true); })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => { load(); }, [load]);

  if (!loaded) {
    return (
      <DashboardShell>
        <div className="legion"><p style={{ color: 'var(--text-muted)', padding: '2rem' }}>Loading legion...</p></div>
      </DashboardShell>
    );
  }

  if (!legionData?.legion) {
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
            <button className="btn btn-gold btn-glow" onClick={() => setShowFoundModal(true)}>Found a Legion</button>
            <button className="btn btn-outline" onClick={() => load()}>Refresh</button>
          </div>
        </Reveal>

        {/* Found a Legion modal */}
        {showFoundModal && (
          <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowFoundModal(false)}>
            <div className="card" style={{ padding: '2rem', maxWidth: '400px', width: '90%' }} onClick={e => e.stopPropagation()}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.75rem' }}>Found a Legion</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Choose a name for your legion (3-20 characters).</p>
              <input
                type="text" value={legionName} onChange={e => setLegionName(e.target.value)}
                placeholder="Legion name" maxLength={20}
                style={{ width: '100%', padding: '0.6rem 0.8rem', fontSize: '0.9rem', background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '1rem' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-gold btn-sm" disabled={founding || legionName.trim().length < 3} onClick={async () => {
                  setFounding(true);
                  try {
                    await apiFetch('/api/legion/create', { method: 'POST', body: JSON.stringify({ name: legionName.trim() }) });
                    setShowFoundModal(false); setLegionName(''); load();
                  } catch { /* error shown by apiFetch */ }
                  setFounding(false);
                }}>{founding ? 'Founding...' : 'Found Legion'}</button>
                <button className="btn btn-outline btn-sm" onClick={() => setShowFoundModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const legion = legionData.legion;
  const members = legionData.members;
  const memberCount = members.length;

  return (
    <div className="legion">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Legio</span>
            <h1>
              The <span className="text-gradient-gold">{legion.displayName ?? legion.name}</span>
            </h1>
            <p>Your legion overview and members.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-outline btn-sm" onClick={() => setShowInviteModal(true)}>Invite</button>
            <button className="btn btn-outline btn-sm" onClick={() => load()}>Refresh</button>
            <button className="btn btn-blood btn-sm" onClick={() => setShowLeaveConfirm(true)}>Leave</button>
          </div>
        </div>
      </header>

      {/* Legion banner + identity */}
      <section className="block">
        <Reveal className="card banner">
          <div className="banner-glow" aria-hidden />
          <div className="banner-info">
            <div className="banner-level">Level {legion.level}</div>
            <div className="banner-meta">
              <span className="bm-item"><Icon name="users" size={14} /> {memberCount} / {legion.maxMembers} members</span>
              <span className="bm-item"><Icon name="zap" size={14} /> {formatAmount(legion.xp)} XP</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Members */}
      <section className="block">
        <div className="block-head">
          <h2>Roster</h2>
          <span className="block-sub">{memberCount} legionnaires</span>
        </div>
        <Reveal className="table-wrap">
          <table className="table-roman">
            <thead>
              <tr>
                <th>Legionnaire</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.uuid}>
                  <td>{m.username ?? m.uuid.slice(0, 8)}</td>
                  <td>
                    <span className="role-badge" style={{ color: ROLE_COLOR[m.role] ?? '#9aa0a6', borderColor: `${ROLE_COLOR[m.role] ?? '#9aa0a6'}66`, background: `${ROLE_COLOR[m.role] ?? '#9aa0a6'}14` }}>
                      {m.role}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      {/* Projects + Upgrades, Coming Soon */}
      <section className="block duo-grid">
        <div className="sub-block">
          <div className="block-head">
            <h2>Projects</h2>
            <span className="block-sub">Coming Soon</span>
          </div>
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>Legion projects are being built. Check back after launch!</p>
          </div>
        </div>

        <div className="sub-block">
          <div className="block-head">
            <h2>Upgrades</h2>
            <span className="block-sub">Coming Soon</span>
          </div>
          <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>Legion upgrades are being built. Check back after launch!</p>
          </div>
        </div>
      </section>

      {/* Leave legion confirmation */}
      {showLeaveConfirm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowLeaveConfirm(false)}>
          <div className="card" style={{ padding: '2rem', maxWidth: '400px', width: '90%' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Leave {legion.name}?</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>You will lose access to the legion bank and shared perks.</p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-blood btn-sm" disabled={leaving} onClick={async () => {
                setLeaving(true);
                try { await apiFetch('/api/legion/leave', { method: 'POST' }); setShowLeaveConfirm(false); load(); } catch {}
                setLeaving(false);
              }}>{leaving ? 'Leaving...' : 'Yes, leave'}</button>
              <button className="btn btn-outline btn-sm" onClick={() => setShowLeaveConfirm(false)}>Stay</button>
            </div>
          </div>
        </div>
      )}

      {/* Invite modal */}
      {showInviteModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={() => setShowInviteModal(false)}>
          <div className="card" style={{ padding: '2rem', maxWidth: '400px', width: '90%' }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Invite to {legion.name}</h3>
            <input
              type="text" value={inviteName} onChange={e => setInviteName(e.target.value)}
              placeholder="Player username" maxLength={16}
              style={{ width: '100%', padding: '0.6rem 0.8rem', fontSize: '0.9rem', background: 'var(--bg-input, rgba(0,0,0,0.2))', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '1rem' }}
            />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="btn btn-gold btn-sm" disabled={inviting || inviteName.trim().length < 3} onClick={async () => {
                setInviting(true);
                try { await apiFetch('/api/legion/invite', { method: 'POST', body: JSON.stringify({ username: inviteName.trim() }) }); setShowInviteModal(false); setInviteName(''); } catch {}
                setInviting(false);
              }}>{inviting ? 'Inviting...' : 'Send Invite'}</button>
              <button className="btn btn-outline btn-sm" onClick={() => setShowInviteModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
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
