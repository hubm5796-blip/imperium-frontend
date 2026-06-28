'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors } from '@/lib/gamedata';

export default function LinkMinecraft() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.imperiummc.net/api/auth/user', { credentials: 'include' })
      .then(r => !r.ok ? Promise.reject() : r.json())
      .then(setUser)
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ backgroundColor: colors.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: colors.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: '1px solid rgba(212, 165, 79, 0.2)', padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Back</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: colors.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: colors.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Link Minecraft Account</h1>
        <p style={{ color: colors.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Connect your Minecraft account to track your progress on Imperium.</p>

        {user.minecraftUUID ? (
          <div style={{ backgroundColor: colors.white, border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginRight: '1rem' }}>✓</div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#059669', marginTop: 0, marginBottom: '0.25rem' }}>Minecraft Linked</h2>
                <p style={{ color: colors.charcoal, fontSize: '0.9rem', margin: 0 }}>UUID: {user.minecraftUUID}</p>
              </div>
            </div>
            <button style={{ backgroundColor: colors.error, color: colors.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
              Unlink Account
            </button>
          </div>
        ) : (
          <div style={{ backgroundColor: colors.white, border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>How to Link</h2>
            <ol style={{ color: colors.charcoal, fontSize: '0.95rem', lineHeight: 1.8, paddingLeft: '1.5rem', margin: 0 }}>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Join Imperium server</strong> (coming soon)
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Use the command:</strong>
                <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '0.5rem', padding: '0.75rem 1rem', marginTop: '0.5rem', fontFamily: 'monospace', fontSize: '0.9rem' }}>
                  /account link {user.email}
                </div>
              </li>
              <li style={{ marginBottom: '1rem' }}>
                <strong>Automatic verification</strong> will complete the linking
              </li>
            </ol>
            <div style={{ marginTop: '1.5rem', backgroundColor: 'rgba(212, 165, 79, 0.1)', border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '0.5rem', padding: '1rem' }}>
              <p style={{ color: colors.charcoal, fontSize: '0.9rem', margin: 0 }}>The server is not online yet. Link your account once it launches to start tracking your progress.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


