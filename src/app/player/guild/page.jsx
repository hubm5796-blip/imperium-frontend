'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function GuildPage() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={async () => { try { await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); } finally { router.push('/'); } }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
        {isMobile ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
            <button onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.charcoal, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '44px', left: '0.5rem', right: '0.5rem', backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.15)`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem' }}>
                <Link href="/player/dashboard" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Overview</Link>
                <Link href="/player/cosmetics" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Cosmetics</Link>
                <Link href="/player/story" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Story</Link>
                <Link href="/player/tournaments" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Tournaments</Link>
                <Link href="/player/leaderboards" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Leaderboards</Link>
                <Link href="/player/guild" onClick={() => setNavOpen(false)} style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Guild</Link>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
            <Link href="/player/dashboard" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Overview</Link>
            <Link href="/player/cosmetics" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Cosmetics</Link>
            <Link href="/player/story" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Story</Link>
            <Link href="/player/tournaments" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Tournaments</Link>
            <Link href="/player/leaderboards" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Leaderboards</Link>
            <Link href="/player/guild" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem' }}>Guild</Link>
          </div>
        )}
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Guild</h1>
        <p style={{ fontSize: '1.1rem', color: c.charcoal, opacity: 0.75, marginBottom: '2rem' }}>
          Build your empire with fellow players. Create or join a guild, pool resources, compete in guild wars, and unlock guild-wide perks.
        </p>

        <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: c.darkCharcoal, margin: '0 0 1.5rem 0' }}>Guild Status</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Guild Name</p>
              <p style={{ fontSize: '1rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>Not in a guild</p>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Your Role</p>
              <p style={{ fontSize: '1rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>—</p>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Guild Level</p>
              <p style={{ fontSize: '1rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>—</p>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Members</p>
              <p style={{ fontSize: '1rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>0</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>💎</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Guild Treasury</h3>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Total Balance</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>0D</p>
            </div>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>⚔️</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Guild Wars</h3>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: 0 }}>Wins</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: 0 }}>Losses</p>
                  <p style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>⭐</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Guild Perks</h3>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: c.charcoal, margin: 0 }}>0/10 Perks Unlocked</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Create or join a guild when the server launches to build your empire and compete in guild wars!</p>
        </div>
      </main>
    </div>
  );
}


