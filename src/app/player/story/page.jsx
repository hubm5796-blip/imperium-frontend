'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { colors, ERAS } from '@/lib/gamedata';

export default function StoryPage() {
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

  const currentEra = Math.floor(user.rank / 3) % ERAS.length;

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
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: colors.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Your Story</h1>
        <p style={{ color: colors.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Progress through 8 historical eras. Your choices shape the future.</p>

        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <p style={{ color: colors.charcoal, fontSize: '0.9rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Current Era</p>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, margin: '0 0 0.5rem 0' }}>{ERAS[currentEra].name}</h2>
              <p style={{ color: colors.charcoal, fontSize: '0.85rem', margin: 0 }}>{ERAS[currentEra].year}</p>
            </div>
            <div>
              <p style={{ color: colors.charcoal, fontSize: '0.9rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Progress</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: colors.charcoal, margin: 0 }}>{user.rank} / 25</p>
              <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', borderRadius: '0.25rem', height: '6px', marginTop: '0.5rem' }}>
                <div style={{ backgroundColor: colors.gold, height: '100%', borderRadius: '0.25rem', width: `${(user.rank / 25) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: colors.darkCharcoal, marginBottom: '1.5rem', marginTop: 0 }}>Historical Timeline</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {ERAS.map((era, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: idx === currentEra ? 'rgba(212, 165, 79, 0.15)' : colors.white,
                  border: `1px solid rgba(212, 165, 79, ${idx <= currentEra ? 0.3 : 0.1})`,
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  opacity: idx <= currentEra ? 1 : 0.5,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.charcoal, margin: '0 0 0.25rem 0' }}>
                      {idx < currentEra && '✓ '}
                      {idx === currentEra && '► '}
                      {idx > currentEra && '◯ '}
                      {era.name}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: colors.charcoal, margin: 0 }}>{era.year}</p>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: colors.charcoal, fontWeight: 500, margin: 0 }}>
                    {idx === currentEra ? 'Active' : idx < currentEra ? 'Completed' : 'Locked'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '2rem', backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <p style={{ color: colors.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Story content and decision points will unlock as you progress through each era. Your choices will shape your journey through Imperium.</p>
        </div>
      </main>
    </div>
  );
}


