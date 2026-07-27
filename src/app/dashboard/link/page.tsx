'use client';

import { useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/context/AuthContext';

export default function LinkPage() {
  return (
    <DashboardShell allowUnlinked>
      <LinkAccountForm />
    </DashboardShell>
  );
}

function LinkAccountForm() {
  const { user, isLinked, refreshUser } = useAuth();
  const [copied, setCopied] = useState(false);

  const discordId = user?.discord?.id ?? '';
  const discordUsername = user?.discord?.username ?? '';

  const copyId = () => {
    navigator.clipboard.writeText(discordId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="link-page">
      <header className="page-header">
        <h1>Link your Minecraft account</h1>
        <p>
          Connect your in-game character to your Discord: <strong>{discordUsername}</strong>
        </p>
      </header>

      {isLinked ? (
        <div className="card linked-card">
          <div className="linked-icon">✓</div>
          <h2>Account linked</h2>
          <p>Your Minecraft account is connected. Everything is in sync.</p>
          <Link href="/dashboard" className="btn btn-gold">Back to dashboard</Link>
        </div>
      ) : (
        <>
          <div className="card instructions">
            <h2>How to link your account</h2>
            <div className="steps">
              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Copy your Discord ID</h3>
                  <p>Your Discord ID is:</p>
                  <div className="id-box">
                    <code>{discordId}</code>
                    <button onClick={copyId} className="btn-copy">
                      {copied ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Join the Minecraft server</h3>
                  <p>Connect to <code className="cmd">imperiummc.net</code> in Minecraft Java Edition.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Run the link command</h3>
                  <p>In game chat, type:</p>
                  <div className="cmd-box">
                    <code>/linkaccount {discordId}</code>
                  </div>
                  <p className="hint">Or type <code className="cmd">/discord link</code> and enter the code below.</p>
                </div>
              </div>

              <div className="step-item">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Done!</h3>
                  <p>Refresh this page after linking in game. Your Minecraft data will appear here automatically.</p>
                  <button onClick={() => refreshUser()} className="btn btn-gold">
                    Check link status
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="card alt-method">
            <h3>Alternative: Code-based linking</h3>
            <p>If the command above doesn't work, you can also link via code:</p>
            <ol>
              <li>Run <code className="cmd">/discord link</code> in game to get a 6-character code</li>
              <li>Type <code className="cmd">/linkaccount &lt;code&gt;</code> in game with your code</li>
            </ol>
          </div>
        </>
      )}

      <style jsx>{`
        .link-page { max-width: 700px; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { font-size: 1.8rem; font-weight: 900; }
        .page-header p { color: var(--text-muted); margin-top: 0.5rem; }

        .card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .instructions h2 {
          font-size: 1.3rem;
          margin-bottom: 1.5rem;
        }

        .steps { display: flex; flex-direction: column; gap: 1.5rem; }
        .step-item { display: flex; gap: 1rem; }
        .step-number {
          width: 36px; height: 36px; flex-shrink: 0;
          display: grid; place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg, #f5e1a4, #d4af37);
          color: #0a0a0a; font-weight: 800; font-size: 1.1rem;
          font-family: 'Cinzel', serif;
        }
        .step-content { flex: 1; }
        .step-content h3 { font-size: 1.05rem; margin-bottom: 0.4rem; }
        .step-content p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; }

        .id-box, .cmd-box {
          display: flex; align-items: center; gap: 0.75rem;
          background: rgba(0, 0, 0, 0.4);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 0.6rem 0.9rem;
          margin-top: 0.5rem;
          font-family: monospace;
          font-size: 0.9rem;
        }
        .cmd-box { color: var(--imperium-gold); }
        .id-box code { color: var(--imperium-gold); flex: 1; word-break: break-all; }

        .btn-copy {
          background: rgba(212, 175, 55, 0.15);
          border: 1px solid rgba(212, 175, 55, 0.3);
          color: var(--imperium-gold);
          padding: 0.3rem 0.7rem;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-copy:hover { background: rgba(212, 175, 55, 0.25); }

        .cmd {
          background: rgba(0, 0, 0, 0.4);
          padding: 0.1rem 0.4rem;
          border-radius: 4px;
          font-family: monospace;
          color: var(--imperium-gold);
          font-size: 0.88rem;
        }

        .hint { font-size: 0.82rem; opacity: 0.7; margin-top: 0.5rem; }

        .btn-gold {
          display: inline-block;
          margin-top: 1rem;
          background: linear-gradient(135deg, #d4af37, #b8923d);
          color: #0a0a0a;
          padding: 0.6rem 1.5rem;
          border-radius: 8px;
          font-weight: 700;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .btn-gold:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3); }

        .alt-method { font-size: 0.9rem; }
        .alt-method h3 { margin-bottom: 0.5rem; font-size: 1rem; }
        .alt-method ol { padding-left: 1.2rem; color: var(--text-muted); line-height: 1.8; }

        .linked-card {
          border-color: rgba(16, 185, 129, 0.4);
          text-align: center;
          padding: 3rem;
        }
        .linked-icon { font-size: 3rem; color: #10b981; }
        .linked-card h2 { color: #10b981; }
      `}</style>
    </div>
  );
}
