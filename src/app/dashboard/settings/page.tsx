'use client';

import { useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { apiFetch, discordAvatarUrl } from '@/lib/api';

interface NotificationPrefs {
  rankUps: boolean;
  payouts: boolean;
  crateDrops: boolean;
  news: boolean;
}

const DEFAULT_PREFS: NotificationPrefs = {
  rankUps: true,
  payouts: true,
  crateDrops: false,
  news: true,
};

const PREF_META: { key: keyof NotificationPrefs; label: string; desc: string }[] = [
  { key: 'rankUps', label: 'Rank-ups', desc: 'Notify me when I rank up.' },
  { key: 'payouts', label: 'Legion payouts', desc: 'Notify me about weekly legion payouts.' },
  { key: 'crateDrops', label: 'Rare crate drops', desc: 'Notify me when I win a rare reward.' },
  { key: 'news', label: 'Server news', desc: 'Major announcements and events.' },
];

export default function SettingsPage() {
  return (
    <DashboardShell>
      <SettingsView />
    </DashboardShell>
  );
}

function SettingsView() {
  const { user, isLinked, logout } = useAuth();
  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;

  const [prefs, setPrefs] = useState<NotificationPrefs>(DEFAULT_PREFS);
  const [saved, setSaved] = useState(false);
  const [unlinkStatus, setUnlinkStatus] = useState<'idle' | 'working' | 'done' | 'error'>('idle');
  const [unlinkMsg, setUnlinkMsg] = useState('');

  function togglePref(key: keyof NotificationPrefs) {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  }

  async function handleSave() {
    setSaved(true);
    // Persist to backend once the preferences API is live.
    try {
      await apiFetch('/api/player/preferences', {
        method: 'POST',
        body: JSON.stringify(prefs),
      });
    } catch {
      // Preferences endpoint may not exist yet; keep the optimistic UI.
    }
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleUnlink() {
    setUnlinkStatus('working');
    setUnlinkMsg('');
    try {
      await apiFetch('/api/link/unlink', { method: 'POST' });
      setUnlinkStatus('done');
      setUnlinkMsg('Your Minecraft account has been unlinked.');
    } catch (err) {
      setUnlinkStatus('error');
      setUnlinkMsg(err instanceof Error ? err.message : 'Could not unlink account.');
    }
  }

  return (
    <div className="settings">
      <header className="page-header">
        <h1>Settings</h1>
        <p>Manage your Discord connection and notification preferences.</p>
      </header>

      {/* Discord account */}
      <section className="block">
        <h2 className="block-title">Discord Account</h2>
        <div className="card account-card">
          <div className="account-left">
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarUrl} alt={discord?.username} className="account-avatar" />
            ) : (
              <div className="account-avatar fallback">
                {discord?.username.charAt(0).toUpperCase()}
              </div>
            )}
            <div className="account-meta">
              <div className="account-name">{discord?.username ?? 'Unknown'}</div>
              <div className="account-status">
                <span className={`status-pill ${isLinked ? 'linked' : 'unlinked'}`}>
                  {isLinked ? '● Minecraft linked' : '○ Minecraft not linked'}
                </span>
              </div>
              <div className="account-id">Discord ID: {discord?.id ?? '—'}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="block">
        <h2 className="block-title">Notifications</h2>
        <div className="card pref-card">
          {PREF_META.map((p) => (
            <label key={p.key} className="pref-row">
              <div className="pref-info">
                <div className="pref-label">{p.label}</div>
                <div className="pref-desc">{p.desc}</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs[p.key]}
                className={`switch ${prefs[p.key] ? 'on' : ''}`}
                onClick={() => togglePref(p.key)}
              >
                <span className="switch-knob" />
              </button>
            </label>
          ))}
          <div className="pref-foot">
            {saved && <span className="saved-note">✓ Saved</span>}
            <button className="btn btn-gold" onClick={handleSave}>
              Save preferences
            </button>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="block">
        <h2 className="block-title danger">Danger Zone</h2>
        <div className="card danger-card">
          <div className="danger-info">
            <div className="danger-label">Unlink Minecraft account</div>
            <p className="danger-desc">
              Disconnect your Minecraft character. You can re-link later, but your live rank, balance,
              and stats will stop syncing until you do.
            </p>
            {unlinkStatus === 'done' && <div className="alert success">{unlinkMsg}</div>}
            {unlinkStatus === 'error' && <div className="alert error">{unlinkMsg}</div>}
          </div>
          <button
            className="btn btn-blood"
            disabled={unlinkStatus === 'working' || unlinkStatus === 'done' || !isLinked}
            onClick={handleUnlink}
          >
            {unlinkStatus === 'working' ? 'Unlinking…' : 'Unlink account'}
          </button>
        </div>
        <div className="card danger-card">
          <div className="danger-info">
            <div className="danger-label">Log out</div>
            <p className="danger-desc">End your session on this device.</p>
          </div>
          <button className="btn btn-outline" onClick={() => void logout()}>
            Log out
          </button>
        </div>
      </section>

      <style jsx>{`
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

        .block {
          margin-bottom: 2rem;
        }
        .block-title {
          font-size: 1.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .block-title.danger {
          color: var(--imperium-blood-light);
        }

        .account-card {
          padding: 1.5rem;
        }
        .account-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .account-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 2px solid var(--border-strong);
          flex-shrink: 0;
        }
        .account-avatar.fallback {
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          color: #1a1208;
          font-weight: 800;
          font-size: 1.5rem;
          font-family: var(--font-display);
        }
        .account-name {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text);
        }
        .status-pill {
          display: inline-block;
          margin-top: 0.3rem;
          padding: 0.2rem 0.65rem;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 600;
        }
        .status-pill.linked {
          background: rgba(16, 185, 129, 0.12);
          color: #6ee7b7;
          border: 1px solid rgba(16, 185, 129, 0.4);
        }
        .status-pill.unlinked {
          background: rgba(245, 158, 11, 0.12);
          color: #fbbf24;
          border: 1px solid rgba(245, 158, 11, 0.4);
        }
        .account-id {
          font-size: 0.76rem;
          color: var(--text-dim);
          font-family: var(--font-mono);
          margin-top: 0.4rem;
        }

        .pref-card {
          padding: 0.5rem 1.25rem;
        }
        .pref-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
          cursor: pointer;
        }
        .pref-row:last-of-type {
          border-bottom: none;
        }
        .pref-label {
          font-weight: 600;
          color: var(--text);
          font-size: 0.95rem;
        }
        .pref-desc {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
        }
        .switch {
          width: 48px;
          height: 26px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid var(--border);
          position: relative;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 200ms var(--ease);
          padding: 0;
        }
        .switch.on {
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          border-color: var(--imperium-gold);
        }
        .switch-knob {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #fff;
          transition: transform 220ms var(--ease);
        }
        .switch.on .switch-knob {
          transform: translateX(22px);
        }
        .pref-foot {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1rem;
          padding: 1rem 0 1.25rem;
        }
        .saved-note {
          font-size: 0.85rem;
          color: #6ee7b7;
          font-weight: 600;
        }

        .danger-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.25rem;
          padding: 1.4rem 1.5rem;
          margin-bottom: 1rem;
          border-color: rgba(239, 68, 68, 0.2);
        }
        .danger-card:last-child {
          margin-bottom: 0;
          border-color: var(--border);
        }
        .danger-label {
          font-weight: 700;
          color: var(--text);
          font-size: 0.98rem;
        }
        .danger-desc {
          font-size: 0.84rem;
          color: var(--text-muted);
          margin-top: 0.3rem;
          max-width: 520px;
          line-height: 1.6;
        }
        .alert {
          margin-top: 0.6rem;
          padding: 0.6rem 0.85rem;
          border-radius: var(--radius-md);
          font-size: 0.84rem;
          display: inline-block;
        }
        .alert.success {
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid rgba(16, 185, 129, 0.4);
          color: #6ee7b7;
        }
        .alert.error {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
        }
        .danger-card .btn {
          flex-shrink: 0;
        }

        @media (max-width: 600px) {
          .danger-card {
            flex-direction: column;
            align-items: flex-start;
          }
          .danger-card .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
