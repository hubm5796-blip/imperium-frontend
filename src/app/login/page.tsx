'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

const ERROR_MESSAGES: Record<string, string> = {
  missing_code: 'The login request was incomplete. Please try again.',
  token_failed: 'Discord did not grant a token. Please try again.',
  user_failed: 'We could not fetch your Discord profile. Please try again.',
};

function LoginCard() {
  const { loginWithDiscord } = useAuth();
  const searchParams = useSearchParams();
  const errorCode = searchParams.get('error');
  const from = searchParams.get('from');
  const error = errorCode ? ERROR_MESSAGES[errorCode] ?? 'Login failed. Please try again.' : null;

  return (
    <div className="login-card card">
      <div className="login-mark" aria-hidden>
        ⚜
      </div>
      <h1 className="login-title">Enter the Empire</h1>
      <p className="login-sub">
        Sign in with Discord to track your rank, balances, and stats across the realm.
      </p>

      {error ? (
        <div className="login-error" role="alert">
          {error}
        </div>
      ) : null}

      <button onClick={loginWithDiscord} className="btn btn-discord">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden>
          <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
        Continue with Discord
      </button>

      <p className="login-note">
        {from
          ? 'You need to sign in to view that page.'
          : 'We only request your Discord username and avatar — nothing more.'}
      </p>

      <p className="login-back">
        <Link href="/">← Back to home</Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="login-shell">
      <div className="login-bg" aria-hidden />
      <Suspense fallback={null}>
        <LoginCard />
      </Suspense>
      <style jsx>{`
        .login-shell {
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 2rem 1.5rem;
          position: relative;
          overflow: hidden;
        }
        .login-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 50% 0%, rgba(212, 175, 55, 0.12), transparent 60%),
            radial-gradient(ellipse 40% 30% at 100% 100%, rgba(139, 0, 0, 0.1), transparent 60%);
          pointer-events: none;
        }
        .login-card {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 420px;
          padding: 2.75rem 2.25rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          border-color: var(--border-strong);
        }
        .login-mark {
          font-size: 2.5rem;
          color: var(--imperium-gold);
          margin-bottom: 1rem;
        }
        .login-title {
          font-size: 2rem;
          font-weight: 900;
          margin-bottom: 0.5rem;
        }
        .login-sub {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.65;
          margin-bottom: 1.75rem;
        }
        .login-error {
          width: 100%;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.4);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.88rem;
          margin-bottom: 1.25rem;
        }
        .btn-discord {
          width: 100%;
          background: linear-gradient(135deg, #5865f2, #4752c4);
          color: #fff;
          font-weight: 700;
          font-size: 1rem;
          padding: 0.9rem 1.5rem;
        }
        .btn-discord:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px -8px rgba(88, 101, 242, 0.55);
        }
        .login-note {
          margin-top: 1.5rem;
          font-size: 0.82rem;
          color: var(--text-dim);
          max-width: 300px;
        }
        .login-back {
          margin-top: 1.25rem;
          font-size: 0.88rem;
        }
        .login-back a {
          color: var(--text-muted);
          transition: var(--transition);
        }
        .login-back a:hover {
          color: var(--imperium-gold);
        }
      `}</style>
    </div>
  );
}
