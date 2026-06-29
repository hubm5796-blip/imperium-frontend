'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function LinkMinecraft() {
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
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: c.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Link Minecraft Account</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Connect your Minecraft account to track your progress on Imperium.</p>

        {user.minecraftUUID ? (
          <div style={{ backgroundColor: c.white, border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md, minHeight: '44px' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginRight: '1rem' }}>✓</div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#059669', marginTop: 0, marginBottom: '0.25rem' }}>Minecraft Linked</h2>
                <p style={{ color: c.charcoal, fontSize: '0.9rem', margin: 0 }}>UUID: {user.minecraftUUID}</p>
              </div>
            </div>
            <button disabled style={{ backgroundColor: c.status.error, color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: theme.radius.md, cursor: 'not-allowed', fontWeight: 600, fontSize: '0.9rem', minHeight: '44px', opacity: 0.5 }}>
              Unlink Account (Coming Soon)
            </button>
          </div>
        ) : (
          <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>How to Link</h2>
            <ol style={{ color: c.charcoal, fontSize: '0.95rem', lineHeight: 1.8, paddingLeft: '1.5rem', margin: 0 }}>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Join Imperium server</strong> (coming soon)
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Use the command:</strong>
                <div style={{ backgroundColor: `${c.border}20`, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '0.75rem 1rem', marginTop: '0.5rem', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                  /account link {user.email}
                </div>
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Automatic verification</strong> will complete the linking
              </li>
            </ol>
            <div style={{ marginTop: '1.5rem', backgroundColor: `${c.border}20`, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '1rem' }}>
              <p style={{ color: c.charcoal, fontSize: '0.9rem', margin: 0 }}>The server is not online yet. Link your account once it launches to start tracking your progress.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}





