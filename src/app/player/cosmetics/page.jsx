'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors, COSMETICS } from '@/lib/gamedata';

export default function CosmeticsPage() {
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
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/player/dashboard" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: colors.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: colors.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Your Cosmetics</h1>
        <p style={{ color: colors.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Earn exclusive cosmetics by progressing through ranks and completing challenges.</p>

        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '3rem', textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', marginBottom: '2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, color: colors.charcoal, marginBottom: '0.5rem' }}>No Cosmetics Yet</h2>
          <p style={{ color: colors.charcoal, fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '500px', margin: '0 auto' }}>
            You haven't earned any cosmetics yet. Complete challenges and progress through ranks to unlock unique cosmetics that showcase your achievements.
          </p>
          <Link href="/player/dashboard" style={{
            display: 'inline-block',
            backgroundColor: colors.gold,
            color: colors.white,
            padding: '0.75rem 1.5rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: 600,
            marginTop: '1.5rem',
            transition: 'all 200ms ease-out',
          }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.burgundy}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.gold}
          >
            Back to Dashboard
          </Link>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: colors.darkCharcoal, margin: '0 0 1rem 0' }}>Available Cosmetics (Coming Soon)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
            {COSMETICS.map((cosmetic, idx) => (
              <div key={idx} style={{
                backgroundColor: colors.white,
                border: `1px solid rgba(212, 165, 79, 0.2)`,
                borderRadius: '0.5rem',
                padding: '1rem',
                textAlign: 'center',
                opacity: 0.6,
              }}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔒</div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: colors.charcoal, margin: 0 }}>{cosmetic}</p>
                <p style={{ fontSize: '0.75rem', color: colors.charcoal, margin: '0.25rem 0 0 0' }}>Locked</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}


