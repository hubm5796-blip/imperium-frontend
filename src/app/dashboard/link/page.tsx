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
        <p>Connect your in-game character to Discord: <strong>{discordUsername}</strong></p>
      </header>

      {isLinked ? (
        <div className="card linked-card">
          <div className="linked-icon">✓</div>
          <h2>Account linked!</h2>
          <p>Your Minecraft account is connected. Your stats and data will show here.</p>
          <Link href="/dashboard" className="btn-gold">Back to dashboard</Link>
        </div>
      ) : (
        <div className="card instructions">
          <h2>How to link</h2>
          <div className="steps">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Copy your Discord ID</h3>
                <div className="id-box">
                  <code>{discordId}</code>
                  <button onClick={copyId} className="btn-copy">{copied ? '✓ Copied' : 'Copy'}</button>
                </div>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Join ImperiumMC</h3>
                <p>Connect to the server in Minecraft.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Run this command in chat</h3>
                <div className="cmd-box">
                  <code>/imc-link {discordId}</code>
                </div>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Done!</h3>
                <p>Come back here and click below to see your stats.</p>
                <button onClick={() => refreshUser()} className="btn-gold">Check link status</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{{`
        .link-page { max-width: 600px; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { font-size: 1.8rem; font-weight: 900; }
        .page-header p { color: #888; margin-top: 0.5rem; }

        .card {
          background: rgba(255,255,255,0.02);
          border: 1px solid #222;
          border-radius: 12px;
          padding: 1.5rem;
        }

        .instructions h2 { font-size: 1.3rem; margin-bottom: 1.5rem; }
        .steps { display: flex; flex-direction: column; gap: 1.5rem; }
        .step-item { display: flex; gap: 1rem; }
        .step-number {
          width: 36px; height: 36px; flex-shrink: 0;
          display: grid; place-items: center;
          border-radius: 50%;
          background: linear-gradient(135deg, #f5e1a4, #d4af37);
          color: #0a0a0a; font-weight: 800;
        }
        .step-content { flex: 1; }
        .step-content h3 { font-size: 1.05rem; margin-bottom: 0.4rem; }
        .step-content p { color: #888; font-size: 0.9rem; }

        .id-box, .cmd-box {
          display: flex; align-items: center; gap: 0.75rem;
          background: rgba(0,0,0,0.4);
          border: 1px solid #222;
          border-radius: 8px;
          padding: 0.6rem 0.9rem;
          margin-top: 0.5rem;
          font-family: monospace;
          font-size: 0.9rem;
          color: #d4af37;
        }
        .id-box code { flex: 1; word-break: break-all; }

        .btn-copy {
          background: rgba(212,175,55,0.15);
          border: 1px solid rgba(212,175,55,0.3);
          color: #d4af37;
          padding: 0.3rem 0.7rem;
          border-radius: 6px;
          font-size: 0.8rem;
          cursor: pointer;
        }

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
        }

        .linked-card {
          border-color: rgba(16,185,129,0.4);
          text-align: center;
          padding: 3rem;
        }
        .linked-icon { font-size: 3rem; color: #10b981; }
        .linked-card h2 { color: #10b981; }
      `}}</style>
    </div>
  );
}
