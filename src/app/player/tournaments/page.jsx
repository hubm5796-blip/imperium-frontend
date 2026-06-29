'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function TournamentsPage() {
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={async () => { try { await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); } catch (e) {} finally { router.push('/'); } }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: isMobile ? '1rem' : '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem', flexWrap: isMobile ? 'wrap' : 'nowrap', overflowX: isMobile ? 'auto' : 'visible' }}>
          <Link href="/player/dashboard" style={{ color: c.charcoal, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Overview</Link>
          <Link href="/player/cosmetics" style={{ color: c.charcoal, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Cosmetics</Link>
          <Link href="/player/story" style={{ color: c.charcoal, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Story</Link>
          <Link href="/player/tournaments" style={{ color: c.gold, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem', whiteSpace: 'nowrap' }}>Tournaments</Link>
          <Link href="/player/leaderboards" style={{ color: c.charcoal, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Leaderboards</Link>
          <Link href="/player/guild" style={{ color: c.charcoal, textDecoration: 'none', fontSize: isMobile ? '0.8rem' : '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Guild</Link>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Tournaments</h1>
        <p style={{ fontSize: '1.1rem', color: c.charcoal, opacity: 0.75, marginBottom: '2rem' }}>
          Compete in seasonal PvP tournaments, guild battles, and special events. Track your wins, climb the rankings, and earn exclusive rewards.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Tournament Wins</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Win Streak</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Prizes Earned</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0D</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Ranking</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>—</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>⚔️</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Active Tournaments</h2>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: c.charcoal, margin: 0 }}>None active yet</p>
            </div>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>👥</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Guild Wars</h2>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: c.charcoal, margin: 0 }}>Join a guild to participate</p>
            </div>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>🎯</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.darkCharcoal, margin: 0 }}>Seasonal Events</h2>
            </div>
            <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.9rem', color: c.charcoal, margin: 0 }}>Events launching at server launch</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Tournament features launch at server launch. Prepare your skills and build your team!</p>
        </div>
      </main>
    </div>
  );
}


