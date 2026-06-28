'use client';

import { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function LoginPage() {
  const [authUrl, setAuthUrl] = useState('');

  useEffect(() => {
    const url = new URL('https://discord.com/api/oauth2/authorize');
    url.searchParams.set('client_id', '1520285608906330293');
    url.searchParams.set('redirect_uri', 'https://imperiummc.net/api/auth/discord-callback');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', 'identify');
    setAuthUrl(url.toString());
  }, []);

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
              Enter Imperium
            </h1>
            <p style={{ fontSize: '1rem', color: colors.cream, opacity: 0.85, lineHeight: 1.6 }}>
              Sign in with your Discord account. No passwords, no emails. Just you and your Minecraft empire.
            </p>
          </div>

          {authUrl && (
            <a
              href={authUrl}
              style={{
                display: 'inline-block',
                backgroundColor: '#5865F2',
                color: 'white',
                padding: '1rem 3rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                transition: 'background-color 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = '#4752C4')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#5865F2')}
            >
              Login with Discord
            </a>
          )}

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid ' + colors.gold + '33' }}>
            <p style={{ fontSize: '0.9rem', color: colors.cream, opacity: 0.7, marginBottom: '0.5rem' }}>
              Fresh player?
            </p>
            <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.6 }}>
              Just log in with Discord. We'll create your account automatically.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
