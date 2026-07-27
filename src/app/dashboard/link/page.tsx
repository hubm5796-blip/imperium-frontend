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
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'checking' | 'success' | 'error'>('idle');

  const handleCheck = async () => {
    setStatus('checking');
    await refreshUser();
    setStatus('idle');
  };

  return (
    <div className="link-page">
      <header className="page-header">
        <h1>Link your Minecraft account</h1>
        <p>Connect your in-game character to Discord: <strong>{user?.discord?.username}</strong></p>
      </header>

      {isLinked ? (
        <div className="card linked-card">
          <div className="linked-icon">✓</div>
          <h2>Account linked!</h2>
          <p>Your Minecraft account is connected.</p>
          <Link href="/dashboard" className="btn-gold">Back to dashboard</Link>
        </div>
      ) : (
        <>
          <div className="card instructions">
            <h2>Link your account</h2>
            <div className="steps">
              <div className="step-item">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Get a code in-game</h3>
                  <p>Join ImperiumMC and type in chat:</p>
                  <div className="cmd-box"><code>/discord link</code></div>
                  <p>You'll get a 6-character code. Copy it.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Enter the code in game</h3>
                  <p>Type this in game chat with your code:</p>
                  <div className="cmd-box"><code>/imc-link YOURCODE</code></div>
                  <p>Example: <code style={{color:'#d4af37'}}>/imc-link AB3KX9</code></p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Done!</h3>
                  <p>Click below to refresh and see your linked stats.</p>
                  <button onClick={handleCheck} disabled={status === 'checking'} className="btn-gold">
                    {status === 'checking' ? 'Checking...' : 'Check link status'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="card security-note">
            <h3>🔒 Security</h3>
            <p>This process ensures nobody can link to your Discord without having access to your Minecraft account. The code is single-use and expires in 10 minutes.</p>
          </div>
        </>
      )}

      <style jsx>{`
        .link-page { max-width: 600px; }
        .page-header { margin-bottom: 2rem; }
        .page-header h1 { font-size: 1.8rem; font-weight: 900; }
        .page-header p { color: #888; margin-top: 0.5rem; }

        .card {
          background: rgba(255,255,255,0.02);
          border: 1px solid #222;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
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
        .step-content p { color: #888; font-size: 0.9rem; margin: 0.3rem 0; }

        .cmd-box {
          background: rgba(0,0,0,0.4);
          border: 1px solid #333;
          border-radius: 8px;
          padding: 0.6rem 0.9rem;
          margin: 0.5rem 0;
          font-family: monospace;
          font-size: 0.9rem;
          color: #d4af37;
        }

        .btn-gold {
          display: inline-block;
          margin-top: 1rem;
          background: linear-gradient(135deg, #d4af37, #b8923d);
          color: #0a0a0a;
          padding: 0.6rem 1.5rem;
          border-radius: 8px;
          font-weight: 700;
          border: none;
          cursor: pointer;
        }
        .btn-gold:disabled { opacity: 0.6; cursor: wait; }

        .security-note { font-size: 0.88rem; }
        .security-note h3 { color: #10b981; margin-bottom: 0.5rem; }
        .security-note p { color: #888; line-height: 1.6; }

        .linked-card {
          border-color: rgba(16,185,129,0.4);
          text-align: center;
          padding: 3rem;
        }
        .linked-icon { font-size: 3rem; color: #10b981; }
        .linked-card h2 { color: #10b981; }
      `}</style>
    </div>
  );
}
