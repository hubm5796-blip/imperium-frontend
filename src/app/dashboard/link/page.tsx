'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import Reveal from '@/components/Reveal';
import { Icon, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { BACKEND_URL, apiFetch } from '@/lib/api';

export default function LinkPage() {
  return (
    <DashboardShell allowUnlinked>
      <LinkAccountView />
    </DashboardShell>
  );
}

const BENEFITS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'landmark',
    title: 'Dashboard Access',
    desc: 'Track your rank, balances, stats, and progression in real time from any browser.',
  },
  {
    icon: 'message',
    title: 'Discord Sync',
    desc: 'Your in-game rank and prestige mirror onto Discord roles automatically.',
  },
  {
    icon: 'sparkles',
    title: 'Cosmetics Management',
    desc: 'Browse and preview trails, hats, and effects before equipping them in-game.',
  },
  {
    icon: 'shield',
    title: 'Account Security',
    desc: 'Linking binds your UUID, protecting your progress and purchases.',
  },
];

function LinkAccountView() {
  const { user, isLinked, refreshUser } = useAuth();
  const [checking, setChecking] = useState(false);
  const [unlinking, setUnlinking] = useState(false);
  const [showUnlink, setShowUnlink] = useState(false);

  const mc = user?.minecraft;
  const discord = user?.discord;

  const handleCheck = async () => {
    setChecking(true);
    await refreshUser();
    setChecking(false);
  };

  // Auto-refresh link status every 10s so the user doesn't have to click "Verify"
  useEffect(() => {
    if (isLinked) return;
    const interval = setInterval(() => { void refreshUser(); }, 10000);
    return () => clearInterval(interval);
  }, [isLinked, refreshUser]);

  const handleUnlink = async () => {
    setUnlinking(true);
    try {
      // Best-effort unlink via the backend. Failures are surfaced but never
      // block the local UX — the user can still retry.
      await apiFetch('/api/player/unlink', { method: 'POST' });
    } catch {
      /* swallow — surface state regardless */
    } finally {
      await refreshUser();
      setUnlinking(false);
      setShowUnlink(false);
    }
  };

  return (
    <div className="link-page">
      <Styles />

      <header className="page-header">
        <span className="eyebrow">Account Binding</span>
        <h1>
          Link your <span className="text-gradient-gold">Minecraft</span> account
        </h1>
        <p>Bind your in-game citizen to your Discord identity to unlock the full dashboard.</p>
      </header>

      {/* ───────────── STATUS CARDS ───────────── */}
      <div className="status-grid">
        <Reveal className={`card status-card ${discord ? 'linked' : 'unlinked'}`}>
          <div className="status-head">
            <span className="status-platform-icon discord" aria-hidden>
              <Icon name="message" size={20} />
            </span>
            <div className="status-body">
              <div className="status-label">Discord</div>
              <div className="status-value">{discord?.username ?? 'Not connected'}</div>
            </div>
          </div>
          <span className={`status-pill ${discord ? 'ok' : 'off'}`}>
            <span className="status-dot" aria-hidden />
            {discord ? 'Connected' : 'Disconnected'}
          </span>
        </Reveal>

        <Reveal
          className={`card status-card ${isLinked ? 'linked' : 'unlinked'}`}
          delay={80}
          style={{ ['--rank-color' as string]: 'var(--imperium-gold)' }}
        >
          <div className="status-head">
            <span className="status-platform-icon mc" aria-hidden>
              <Icon name="pickaxe" size={20} />
            </span>
            <div className="status-body">
              <div className="status-label">Minecraft</div>
              <div className="status-value">
                {isLinked ? (mc?.username ?? mc?.uuid ?? 'Linked') : 'Not linked'}
              </div>
            </div>
          </div>
          <span className={`status-pill ${isLinked ? 'ok' : 'off'}`}>
            <span className="status-dot" aria-hidden />
            {isLinked ? 'Linked' : 'Awaiting link'}
          </span>
        </Reveal>
      </div>

      {/* ───────────── MAIN: INSTRUCTIONS OR LINKED STATE ───────────── */}
      {isLinked ? (
        <Reveal className="card linked-card">
          <div className="linked-glow" aria-hidden />
          <div className="linked-icon" aria-hidden>
            <Icon name="check" size={40} />
          </div>
          <h2>Account linked</h2>
          <p>
            Your Minecraft account is bound to <strong>{discord?.username}</strong>. Your rank,
            balances, and stats now flow into the dashboard.
          </p>
          {mc?.uuid && <div className="linked-uuid">{mc.uuid}</div>}
          <div className="linked-actions">
            <Link href="/dashboard" className="btn btn-gold">
              <Icon name="landmark" size={16} /> Back to dashboard
            </Link>
            <button className="btn btn-outline unlink-toggle" onClick={() => setShowUnlink((v) => !v)}>
              <Icon name="link" size={16} /> {showUnlink ? 'Cancel' : 'Unlink account'}
            </button>
          </div>

          {showUnlink && (
            <div className="card unlink-warn">
              <div className="unlink-warn-icon" aria-hidden>
                <Icon name="alert" size={22} />
              </div>
              <h3>This action severs the binding</h3>
              <p>
                Unlinking detaches your Minecraft account from your Discord. You will lose dashboard
                access until you re-link, and any synced Discord roles may be removed. Your in-game
                progress is <strong>not</strong> deleted, but it will no longer appear here.
              </p>
              <button
                className="btn btn-blood"
                onClick={handleUnlink}
                disabled={unlinking}
              >
                {unlinking ? 'Severing…' : 'I understand — unlink'}
              </button>
            </div>
          )}
        </Reveal>
      ) : (
        <Reveal className="card instructions-card">
          <div className="instructions-head">
            <h2>The binding ritual</h2>
            <p>Three steps to bind your Minecraft citizen to this Discord account.</p>
          </div>

          <div className="steps">
            <Step
              num={1}
              title="Receive a sigil in Minecraft"
              body={
                <>
                  <p>Join <strong>ImperiumMC</strong> and type in chat:</p>
                  <div className="cmd-box">
                    <code>/link</code>
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard('/link')}
                      aria-label="Copy command"
                    >
                      <Icon name="package" size={14} />
                    </button>
                  </div>
                  <p>The oracle returns a 6-character sigil &mdash; click it in-game to copy.</p>
                </>
              }
            />
            <Step
              num={2}
              title="Offer the sigil in Discord"
              body={
                <>
                  <p>Head to our Discord server and invoke:</p>
                  <div className="cmd-box">
                    <code>/link YOURCODE</code>
                    <button
                      className="copy-btn"
                      onClick={() => copyToClipboard('/link YOURCODE')}
                      aria-label="Copy command"
                    >
                      <Icon name="package" size={14} />
                    </button>
                  </div>
                  <p>
                    For example: <code className="inline-code">/link AB3KX9</code>
                  </p>
                </>
              }
            />
            <Step
              num={3}
              title="Seal the pact"
              body={
                <>
                  <p>Return here and verify the binding has taken hold.</p>
                  <button onClick={handleCheck} disabled={checking} className="btn btn-gold btn-glow verify-btn">
                    {checking ? 'Consulting the oracle…' : 'Verify link status'}
                  </button>
                </>
              }
            />
          </div>
        </Reveal>
      )}

      {/* ───────────── BENEFITS ───────────── */}
      <section className="block">
        <div className="block-head">
          <h2>Why bind your account?</h2>
        </div>
        <div className="benefits-grid">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} className="card card-hover benefit-card" delay={i * 60}>
              <span className="benefit-icon" aria-hidden>
                <Icon name={b.icon} size={22} />
              </span>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Backend base note (dev visibility only; harmless in prod) */}
      <p className="api-note" aria-hidden>
        Endpoint base: {BACKEND_URL}
      </p>
    </div>
  );
}

function Step({
  num,
  title,
  body,
}: {
  num: number;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <div className="step-item">
      <div className="step-number">{num}</div>
      <div className="step-content">
        <h3>{title}</h3>
        {body}
      </div>
    </div>
  );
}

function copyToClipboard(text: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    void navigator.clipboard.writeText(text).catch(() => {});
  }
}

/** Scoped <style> — matches the dashboard page's Styles() pattern. */
function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: LINK_CSS }} />;
}

const LINK_CSS = `
.link-page {
  max-width: 860px;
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

/* ─── STATUS CARDS ─── */
.status-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  margin-bottom: 2rem;
}
.status-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.4rem;
  border-top: 2px solid var(--border-strong);
}
.status-card.linked {
  border-top-color: #10b981;
}
.status-card.unlinked {
  border-top-color: #f59e0b;
}
.status-head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
}
.status-platform-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-strong);
  flex-shrink: 0;
}
.status-platform-icon.discord {
  background: linear-gradient(135deg, rgba(88, 101, 242, 0.25), rgba(88, 101, 242, 0.08));
  color: #aab2ff;
  border-color: rgba(88, 101, 242, 0.4);
}
.status-platform-icon.mc {
  background: linear-gradient(135deg, rgba(74, 222, 74, 0.2), rgba(74, 222, 74, 0.06));
  color: #6ee7a0;
  border-color: rgba(74, 222, 74, 0.35);
}
.status-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.status-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--imperium-gold);
}
.status-value {
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--imperium-marble);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  border: 1px solid transparent;
  flex-shrink: 0;
}
.status-pill.ok {
  background: rgba(16, 185, 129, 0.15);
  color: #6ee7b7;
  border-color: rgba(16, 185, 129, 0.4);
}
.status-pill.off {
  background: rgba(245, 158, 11, 0.15);
  color: #fcd34d;
  border-color: rgba(245, 158, 11, 0.4);
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
}

/* ─── INSTRUCTIONS CARD ─── */
.instructions-card,
.linked-card {
  position: relative;
  padding: 2rem;
  margin-bottom: 2.25rem;
  overflow: hidden;
}
.instructions-head h2 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  margin-bottom: 0.4rem;
}
.instructions-head p {
  color: var(--text-muted);
  font-size: 0.92rem;
  margin-bottom: 1.75rem;
}
.steps {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.step-item {
  display: flex;
  gap: 1.1rem;
}
.step-number {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  color: var(--imperium-gold);
  font-weight: 900;
  font-family: var(--font-display);
  font-size: 1.1rem;
  box-shadow: 0 6px 20px -6px rgba(212, 175, 55, 0.6);
}
.step-content {
  flex: 1;
  min-width: 0;
}
.step-content h3 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--imperium-marble);
  margin-bottom: 0.5rem;
}
.step-content p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0.35rem 0;
}
.cmd-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  background: rgba(10, 10, 10, 0.6);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 0.55rem 0.9rem;
  margin: 0.5rem 0;
}
.cmd-box code {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  color: var(--imperium-gold-light);
  font-weight: 600;
}
.inline-code {
  font-family: var(--font-mono);
  color: var(--imperium-gold);
  background: rgba(212, 175, 55, 0.1);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
}
.copy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  width: 28px;
  height: 28px;
  cursor: pointer;
  transition: var(--transition);
}
.copy-btn:hover {
  color: var(--imperium-gold);
  border-color: var(--border-strong);
}
.verify-btn {
  margin-top: 0.5rem;
}

/* ─── LINKED CARD ─── */
.linked-card {
  border-color: rgba(16, 185, 129, 0.35);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.linked-glow {
  position: absolute;
  top: -40%;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 120%;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.14), transparent 65%);
  pointer-events: none;
}
.linked-card > * {
  position: relative;
  z-index: 1;
}
.linked-icon {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.25), rgba(16, 185, 129, 0.08));
  border: 1px solid rgba(16, 185, 129, 0.45);
  color: #6ee7b7;
  margin-bottom: 1rem;
  box-shadow: 0 0 30px rgba(16, 185, 129, 0.3);
}
.linked-card h2 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  color: #6ee7b7;
  margin-bottom: 0.6rem;
}
.linked-card > p {
  color: var(--text-muted);
  max-width: 440px;
  font-size: 0.95rem;
  line-height: 1.6;
}
.linked-card > p strong {
  color: var(--imperium-marble);
}
.linked-uuid {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--text-dim);
  margin-top: 0.5rem;
  word-break: break-all;
}
.linked-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
}
.unlink-toggle {
  min-height: 48px;
}

/* ─── UNLINK WARNING ─── */
.unlink-warn {
  margin-top: 1.5rem;
  border-color: rgba(139, 0, 0, 0.45);
  background: rgba(139, 0, 0, 0.06);
  text-align: left;
  align-items: flex-start;
  width: 100%;
  max-width: 460px;
}
.unlink-warn-icon {
  color: var(--imperium-blood-light);
  margin-bottom: 0.4rem;
}
.unlink-warn h3 {
  color: var(--imperium-blood-light);
  font-family: var(--font-display);
  margin-bottom: 0.5rem;
}
.unlink-warn p {
  color: var(--text-muted);
  font-size: 0.88rem;
  line-height: 1.6;
  margin-bottom: 1rem;
}
.unlink-warn p strong {
  color: var(--imperium-marble);
}
.unlink-warn .btn {
  margin-top: 0;
}

/* ─── BLOCK + BENEFITS ─── */
.block {
  margin-bottom: 2.25rem;
}
.block-head {
  margin-bottom: 1rem;
}
.block-head h2 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}
.benefits-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
}
.benefit-card {
  padding: 1.5rem;
}
.benefit-icon {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.22), rgba(184, 146, 61, 0.08));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
  margin-bottom: 0.85rem;
}
.benefit-card h3 {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--imperium-gold);
  margin-bottom: 0.35rem;
}
.benefit-card p {
  color: var(--text-muted);
  font-size: 0.86rem;
  line-height: 1.6;
}

.api-note {
  margin-top: 1.5rem;
  font-size: 0.7rem;
  color: var(--text-dim);
  font-family: var(--font-mono);
  opacity: 0.5;
}

@media (max-width: 560px) {
  .step-item {
    flex-direction: column;
    gap: 0.75rem;
  }
}
`;
