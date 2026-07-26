'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { discordLoginUrl } from '@/lib/api';

const c = theme.colors;

const ERROR_MESSAGES: Record<string, string> = {
  missing_code: 'The Discord login was cancelled or incomplete. Please try again.',
  callback_failed: 'We could not complete your Discord login. Please try again.',
  backend_unreachable: 'Could not reach the Imperium login server. Please try again shortly.',
};

function LoginContent() {
  const searchParams = useSearchParams();
  const { loginWithDiscord } = useAuth();
  const errorCode = searchParams.get('error');
  const fromPath = searchParams.get('from');

  // Persist where the user came from so we can return them after auth.
  const handleLogin = () => {
    const dest = discordLoginUrl();
    if (fromPath && fromPath.startsWith('/')) {
      window.location.href = `${dest}?from=${encodeURIComponent(fromPath)}`;
    } else {
      loginWithDiscord();
    }
  };

  return (
    <>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 7vw, 2.5rem)', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
          Enter Imperium
        </h1>
        <p style={{ fontSize: '1rem', color: c.cream, opacity: 0.85, lineHeight: 1.6 }}>
          Sign in with your Discord account. No passwords, no emails. Just you and your Minecraft empire.
        </p>
      </div>

      {errorCode && (
        <div style={{ backgroundColor: '#3d1414', border: `1px solid ${c.status.error}55`, color: '#fca5a5', padding: '1rem', borderRadius: theme.radius.md, fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          {ERROR_MESSAGES[errorCode] ?? 'Login failed. Please try again.'}
        </div>
      )}

      <button
        onClick={handleLogin}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.6rem',
          minHeight: '48px',
          backgroundColor: '#5865F2',
          color: 'white',
          padding: '1rem 3rem',
          borderRadius: theme.radius.md,
          border: 'none',
          fontWeight: 700,
          fontSize: '1rem',
          transition: theme.transitions.normal,
          cursor: 'pointer',
          width: '100%',
        }}
      >
        <span aria-hidden style={{ fontSize: '1.1rem' }}></span>
        Login with Discord
      </button>

      <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${c.border}` }}>
        <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.7, marginBottom: '0.5rem' }}>
          Fresh player?
        </p>
        <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.6 }}>
          Just log in with Discord. We&apos;ll create your account automatically.
        </p>
      </div>
    </>
  );
}

export default function LoginPage() {
  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '420px', textAlign: 'center' }}>
          <Suspense fallback={null}>
            <LoginContent />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  );
}
