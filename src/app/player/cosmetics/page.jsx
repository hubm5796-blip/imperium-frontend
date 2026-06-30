'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { RARITY_TIERS, COSMETIC_RANKS } from '@/lib/gamedata';

const c = theme.colors;

export default function CosmeticsPage() {
  const { user, loading, authError, logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [view, setView] = useState('shop');

  useEffect(() => {
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) return <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.cream }}>Loading...</p></div>;

  if (authError || !user) return (
    <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: c.cream, fontSize: '1.1rem', fontWeight: 600 }}>You need to authenticate first</p>
      <a href="https://discord.com/api/oauth2/authorize?client_id=1520285608906330293&redirect_uri=https%3A%2F%2Fimperiummc.net%2Fapi%2Fauth%2Fdiscord-callback&response_type=code&scope=identify%20guilds" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Login with Discord
      </a>
    </div>
  );

  return (
    <div style={{ backgroundColor: c.dark, minHeight: '100vh', paddingBottom: '4rem', color: c.cream }}>
      <header style={{ backgroundColor: c.charcoal, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.gold, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/player/settings" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={logout} style={{ color: c.cream, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
        {isMobile ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
            <button type="button" onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.cream, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitAppearance: 'none', appearance: 'none' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '50px', left: '0', right: '0', backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.15)`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
                <Link href="/player/dashboard" onClick={() => setNavOpen(false)} style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Overview</Link>
                <Link href="/player/cosmetics" onClick={() => setNavOpen(false)} style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Cosmetics</Link>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
            <Link href="/player/dashboard" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Overview</Link>
            <Link href="/player/cosmetics" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem' }}>Cosmetics</Link>
          </div>
        )}
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '1.5rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', marginTop: 0, fontFamily: 'Georgia, serif' }}>Cosmetics</h1>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button onClick={() => setView('shop')} style={{ backgroundColor: view === 'shop' ? c.gold : 'rgba(212, 165, 79, 0.2)', color: view === 'shop' ? c.charcoal : c.gold, padding: '0.6rem 1.2rem', borderRadius: '0.4rem', border: 'none', cursor: 'pointer', fontWeight: 600, minHeight: '44px' }}>Shop</button>
          <button onClick={() => setView('inventory')} style={{ backgroundColor: view === 'inventory' ? c.gold : 'rgba(212, 165, 79, 0.2)', color: view === 'inventory' ? c.charcoal : c.gold, padding: '0.6rem 1.2rem', borderRadius: '0.4rem', border: 'none', cursor: 'pointer', fontWeight: 600, minHeight: '44px' }}>Inventory ({user.cosmetics?.permanent || 0})</button>
          <button onClick={() => setView('ranks')} style={{ backgroundColor: view === 'ranks' ? c.gold : 'rgba(212, 165, 79, 0.2)', color: view === 'ranks' ? c.charcoal : c.gold, padding: '0.6rem 1.2rem', borderRadius: '0.4rem', border: 'none', cursor: 'pointer', fontWeight: 600, minHeight: '44px' }}>Cosmetic Ranks</button>
        </div>

        {view === 'shop' && (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(140px, 1fr))', gap: '1rem' }}>
            {[...Array(12)].map((_, idx) => (
              <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>✨</div>
                <p style={{ fontSize: '0.75rem', fontWeight: 600, color: c.cream, margin: 0 }}>Item {idx + 1}</p>
                <p style={{ fontSize: '0.7rem', color: c.gold, margin: '0.25rem 0 0 0' }}>${Math.floor(Math.random() * 30) + 1}</p>
              </div>
            ))}
          </div>
        )}

        {view === 'inventory' && (
          <div>
            <p style={{ color: c.cream, marginBottom: '1rem' }}>You own {user.cosmetics?.permanent || 0} permanent cosmetics</p>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(110px, 1fr))', gap: '1rem' }}>
              {[...Array(Math.max(1, user.cosmetics?.permanent || 0))].map((_, idx) => (
                <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🎭</div>
                  <p style={{ fontSize: '0.75rem', color: c.cream, margin: 0 }}>Item {idx + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'ranks' && (
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {COSMETIC_RANKS.map((rank, idx) => (
              <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid ${rank.color}`, borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.95rem', fontWeight: 700, color: rank.color, margin: '0 0 0.5rem 0' }}>{rank.name}</p>
                <p style={{ fontSize: '0.75rem', color: c.cream, margin: '0 0 0.25rem 0' }}>${rank.monthlyPrice}/mo</p>
                <p style={{ fontSize: '0.7rem', color: c.gold, margin: 0 }}>or ${rank.permanentPrice}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}




