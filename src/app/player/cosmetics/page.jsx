'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { COSMETICS } from '@/lib/gamedata';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function CosmeticsPage() {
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
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
          <Link href="/player/dashboard" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Overview</Link>
          <Link href="/player/cosmetics" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem' }}>Cosmetics</Link>
          <Link href="/player/story" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Story</Link>
          <Link href="/player/tournaments" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Tournaments</Link>
          <Link href="/player/leaderboards" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Leaderboards</Link>
          <Link href="/player/guild" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Guild</Link>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '1.5rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: c.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Your Cosmetics</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Earn exclusive cosmetics by progressing through ranks and completing challenges.</p>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: isMobile ? '1rem' : '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Cosmetics Owned</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Rarity Points</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Total Value</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0D</p>
          </div>
        </div>

        <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: c.darkCharcoal, margin: '0 0 1.5rem 0' }}>Equipped Cosmetics</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            {['Armor', 'Pet', 'Trail', 'Aura'].map((type, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>{type}</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>Not Equipped</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: c.darkCharcoal, margin: '0 0 1rem 0' }}>Available Cosmetics by Rarity</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
            {[
              { name: 'Common', color: 'rgba(200, 200, 200, 0.3)', count: 0 },
              { name: 'Uncommon', color: 'rgba(148, 187, 68, 0.3)', count: 0 },
              { name: 'Rare', color: 'rgba(73, 147, 220, 0.3)', count: 0 },
              { name: 'Epic', color: 'rgba(165, 114, 206, 0.3)', count: 0 },
              { name: 'Legendary', color: 'rgba(212, 165, 79, 0.3)', count: 0 },
              { name: 'Mythic', color: 'rgba(255, 128, 0, 0.3)', count: 0 },
            ].map((rarity, idx) => (
              <div key={idx} style={{ backgroundColor: rarity.color, border: `1px solid ${rarity.color}`, borderRadius: '0.5rem', padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: c.charcoal, margin: '0 0 0.5rem 0' }}>{rarity.name}</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{rarity.count}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Link your Minecraft account to view your earned cosmetics. Cosmetics sync when you first join the server.</p>
        </div>
      </main>
    </div>
  );
}




