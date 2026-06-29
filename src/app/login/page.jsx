'use client';

import { useEffect, useState } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function LoginPage() {
  const [authUrl, setAuthUrl] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const url = new URL('https://discord.com/api/oauth2/authorize');
    url.searchParams.set('client_id', '1520285608906330293');
    url.searchParams.set('redirect_uri', 'https://imperiummc.net/api/auth/discord-callback');
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', 'identify');
    setAuthUrl(url.toString());
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem' }}>
        <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h1 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
              Enter Imperium
            </h1>
            <p style={{ fontSize: isMobile ? '0.95rem' : '1rem', color: c.cream, opacity: 0.85, lineHeight: 1.6 }}>
              Sign in with your Discord account. No passwords, no emails. Just you and your Minecraft empire.
            </p>
          </div>

          {authUrl && (
            <a
              href={authUrl}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '44px',
                backgroundColor: '#5865F2',
                color: 'white',
                padding: '1rem 3rem',
                borderRadius: theme.radius.md,
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                transition: theme.transitions.normal,
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = '#4752C4')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#5865F2')}
            >
              Login with Discord
            </a>
          )}

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${c.border}` }}>
            <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.7, marginBottom: '0.5rem' }}>
              Fresh player?
            </p>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.6 }}>
              Just log in with Discord. We'll create your account automatically.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
