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
      setTimeout(() => router.push('/dashboard'), 1200);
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

      {isLinked ? (
        <div className="card linked-card">
          <div className="linked-icon" aria-hidden>
            ✓
          </div>
          <h3>Already linked</h3>
          <p>
            Your Minecraft account <strong>{user?.minecraft?.username}</strong> is connected.
          </p>
          <Link href="/dashboard" className="btn btn-gold">
            Back to dashboard
          </Link>
        </div>
      ) : (
        <>
          {/* Step 1 */}
          <div className="card step">
            <h2 className="step-title">Step 1 — Get your link code in-game</h2>
            <ol className="step-list">
              <li>Join the Imperium Minecraft server.</li>
              <li>
                Run the command{' '}
                <code className="cmd">/discord link</code> in chat.
              </li>
              <li>A short link code will be sent to you. Copy it below.</li>
            </ol>
          </div>

          {/* Step 2 */}
          <form className="card step" onSubmit={handleSubmit}>
            <h2 className="step-title">Step 2 — Enter your code</h2>

            {status === 'success' && (
              <div className="alert success" role="status">
                {message}
              </div>
            )}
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
              {status === 'submitting' ? 'Linking…' : status === 'success' ? 'Linked!' : 'Confirm link'}
            </button>
          </form>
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
        .step {
          padding: 1.75rem;
          margin-bottom: 1.5rem;
        }
        .step-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 1rem;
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
        .linked-card h3 {
          color: #10b981;
          font-size: 1.3rem;
        }
        .linked-card p {
          color: var(--text-muted);
          margin-bottom: 1rem;
        }
      `}</style>
    </div>
  );
}
