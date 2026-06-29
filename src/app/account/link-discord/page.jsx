'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function LinkDiscord() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    fetch('https://api.imperiummc.net/api/auth/user', { credentials: 'include' })
      .then(r => !r.ok ? Promise.reject() : r.json())
      .then(setUser)
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.border}`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Back</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: c.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Link Discord Account</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Connect Discord to receive community updates, server notifications, and participate in exclusive Discord features.</p>

        {user.discordId ? (
          <div style={{ backgroundColor: c.white, border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md, minHeight: '44px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginRight: '1rem' }}>✓</div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#059669', marginTop: 0, marginBottom: '0.25rem' }}>Discord Linked</h2>
                <p style={{ color: c.charcoal, fontSize: '0.9rem', margin: 0 }}>ID: {user.discordId}</p>
              </div>
            </div>
            <button disabled style={{ backgroundColor: c.status.success, color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: theme.radius.md, cursor: 'not-allowed', fontWeight: 600, fontSize: '0.9rem', minHeight: '44px', opacity: 0.5 }}>
              Unlink Account (Coming Soon)
            </button>
          </div>
        ) : (
          <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>Connect Discord</h2>
            <p style={{ color: c.charcoal, fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Linking your Discord account allows you to participate in community features and receive server notifications directly in Discord.
            </p>
            <button
              onClick={() => alert('Discord OAuth integration coming soon')}
              style={{ backgroundColor: '#5865F2', color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: theme.radius.md, cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: theme.transitions.normal, minHeight: '44px' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#4752C4'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#5865F2'}
            >
              Connect Discord
            </button>
            <div style={{ marginTop: '1.5rem', backgroundColor: `${c.border}20`, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '1rem' }}>
              <p style={{ color: c.charcoal, fontSize: '0.9rem', margin: 0 }}>Discord integration is coming soon. This will allow you to verify your account and access exclusive community features.</p>
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem', backgroundColor: `${c.border}20`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1rem' : '1.5rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>Benefits</h3>
          <ul style={{ color: c.charcoal, fontSize: '0.9rem', paddingLeft: '1.5rem', margin: 0 }}>
            <li>Server status updates and announcements</li>
            <li>Event notifications and community news</li>
            <li>Exclusive Discord-only features</li>
            <li>Integration with in-game systems</li>
          </ul>
        </div>
      </main>
    </div>
  );
}




