'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';

export default function LinkPage() {
  return (
    <DashboardShell allowUnlinked>
      <LinkAccountForm />
    </DashboardShell>
  );
}

function LinkAccountForm() {
  const { user, isLinked, refreshUser } = useAuth();
  const router = useRouter();
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;

    setStatus('submitting');
    setMessage('');
    try {
      await apiFetch('/api/link/confirm', {
        method: 'POST',
        body: JSON.stringify({ code: trimmed }),
      });
      setStatus('success');
      setMessage('Account linked successfully!');
      await refreshUser();
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Failed to link account.');
    }
  };

  const busy = status === 'submitting' || status === 'success';

  return (
    <div className="link">
      <header className="page-header">
        <h1>Link your Minecraft account</h1>
        <p>
          Connect your in-game character to your Discord: <strong>{user?.discord.username}</strong>
        </p>
      </header>

      {isLinked || status === 'success' ? (
        <div className="card linked-card">
          <div className="linked-icon" aria-hidden>
            ✓
          </div>
          <h2>Account linked</h2>
          <p>
            Your Minecraft account <strong>{user?.minecraft?.username ?? 'your character'}</strong> is
            connected. Everything is in sync.
          </p>
          <Link href="/dashboard" className="btn btn-gold">
            Back to dashboard
          </Link>
        </div>
      ) : (
        <>
          {/* Stepper */}
          <div className="stepper">
            <div className="step-pill active">
              <span className="step-num">1</span>
              <span className="step-label">Run in-game</span>
            </div>
            <div className="step-line" />
            <div className="step-pill active">
              <span className="step-num">2</span>
              <span className="step-label">Enter code</span>
            </div>
            <div className="step-line" />
            <div className="step-pill">
              <span className="step-num">3</span>
              <span className="step-label">Confirm</span>
            </div>
          </div>

          {/* Step 1 */}
          <div className="card step">
            <div className="step-head">
              <span className="step-badge">1</span>
              <h2 className="step-title">Get your link code in-game</h2>
            </div>
            <ol className="step-list">
              <li>Join the ImperiumMC Minecraft server.</li>
              <li>
                Run the command{' '}
                <code className="cmd">/discord link</code> in chat.
              </li>
              <li>A short link code will be sent to you. Copy it for the next step.</li>
            </ol>
          </div>

          {/* Step 2 */}
          <form className="card step" onSubmit={handleSubmit}>
            <div className="step-head">
              <span className="step-badge">2</span>
              <h2 className="step-title">Enter your code</h2>
            </div>

            {status === 'error' && (
              <div className="alert error" role="alert">
                {message}
              </div>
            )}

            <label htmlFor="link-code" className="step-label">
              Link code
            </label>
            <input
              id="link-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. IMP-7K2-9QX"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              disabled={busy}
              className="input code-input"
            />

            <button
              type="submit"
              disabled={busy || !code.trim()}
              className="btn btn-gold submit-btn"
            >
              {status === 'submitting' ? 'Linking…' : 'Confirm link'}
            </button>
          </form>

          {/* Step 3 — confirmation */}
          <div className="card step is-pending">
            <div className="step-head">
              <span className="step-badge">3</span>
              <h2 className="step-title">Confirmation</h2>
            </div>
            <p className="step-pending">
              Once your code is accepted, your Minecraft data will sync automatically and the
              confirmation will appear here. You can then head back to the dashboard.
            </p>
          </div>
        </>
      )}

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

        .stepper {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }
        .step-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.85rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.02);
          font-size: 0.82rem;
          color: var(--text-muted);
        }
        .step-pill.active {
          border-color: var(--border-strong);
          color: var(--imperium-gold);
        }
        .step-num {
          width: 22px;
          height: 22px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: rgba(212, 175, 55, 0.12);
          color: var(--imperium-gold);
          font-weight: 800;
          font-size: 0.78rem;
          font-family: var(--font-display);
        }
        .step-line {
          flex: 1;
          min-width: 20px;
          height: 1px;
          background: var(--border);
        }

        .step {
          padding: 1.6rem;
          margin-bottom: 1.25rem;
        }
        .step.is-pending {
          opacity: 0.7;
        }
        .step-head {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          margin-bottom: 1rem;
        }
        .step-badge {
          width: 30px;
          height: 30px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          color: #1a1208;
          font-weight: 800;
          font-family: var(--font-display);
        }
        .step-title {
          font-size: 1.1rem;
          font-weight: 700;
        }
        .step-list {
          margin: 0;
          padding-left: 1.25rem;
          color: var(--text);
          opacity: 0.92;
          line-height: 1.9;
          font-size: 0.92rem;
        }
        .cmd {
          background: rgba(10, 10, 10, 0.7);
          padding: 0.15rem 0.45rem;
          border-radius: var(--radius-sm);
          font-family: var(--font-mono);
          color: var(--imperium-gold);
          border: 1px solid var(--border);
        }
        .step-label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--imperium-gold);
        }
        .code-input {
          font-family: var(--font-mono);
          font-size: 1rem;
          letter-spacing: 0.05em;
        }
        .submit-btn {
          margin-top: 1.25rem;
          width: 100%;
        }
        .submit-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }
        .step-pending {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.7;
        }
        .alert {
          padding: 0.8rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.9rem;
          margin-bottom: 1rem;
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

        .linked-card {
          border-color: rgba(16, 185, 129, 0.4);
          text-align: center;
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .linked-icon {
          font-size: 2.5rem;
          color: #10b981;
          margin-bottom: 0.25rem;
        }
        .linked-card h2 {
          color: #10b981;
          font-size: 1.4rem;
        }
        .linked-card p {
          color: var(--text-muted);
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  );
}
