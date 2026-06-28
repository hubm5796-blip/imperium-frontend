'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors } from '@/lib/gamedata';

export default function LinkDiscord() {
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
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: colors.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Link Discord Account</h1>
        <p style={{ color: colors.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Connect Discord to receive community updates, server notifications, and participate in exclusive Discord features.</p>

        {user.discordId ? (
          <div style={{ backgroundColor: colors.white, border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '2rem', marginRight: '1rem' }}>✓</div>
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#059669', marginTop: 0, marginBottom: '0.25rem' }}>Discord Linked</h2>
                <p style={{ color: colors.charcoal, fontSize: '0.9rem', margin: 0 }}>ID: {user.discordId}</p>
              </div>
            </div>
            <button style={{ backgroundColor: colors.error, color: colors.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
              Unlink Account
            </button>
          </div>
        ) : (
          <div style={{ backgroundColor: colors.white, border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>Connect Discord</h2>
            <p style={{ color: colors.charcoal, fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
              Linking your Discord account allows you to participate in community features and receive server notifications directly in Discord.
            </p>
            <button
              onClick={() => alert('Discord OAuth integration coming soon')}
              style={{ backgroundColor: '#5865F2', color: colors.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: 'all 200ms ease-out' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#4752C4'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#5865F2'}
            >
              Connect Discord
            </button>
            <div style={{ marginTop: '1.5rem', backgroundColor: 'rgba(212, 165, 79, 0.1)', border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '0.5rem', padding: '1rem' }}>
              <p style={{ color: colors.charcoal, fontSize: '0.9rem', margin: 0 }}>Discord integration is coming soon. This will allow you to verify your account and access exclusive community features.</p>
            </div>
          </div>
        )}

        <div style={{ marginTop: '2rem', backgroundColor: 'rgba(212, 165, 79, 0.1)', border: '1px solid rgba(212, 165, 79, 0.2)', borderRadius: '1rem', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>Benefits</h3>
          <ul style={{ color: colors.charcoal, fontSize: '0.9rem', paddingLeft: '1.5rem', margin: 0 }}>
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


