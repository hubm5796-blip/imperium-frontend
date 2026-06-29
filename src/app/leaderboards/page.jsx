'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function LeaderboardsPage() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <h1 style={{ fontSize: isMobile ? '1.5rem' : 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Leaderboards</h1>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏱</div>
          <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: c.cream, opacity: 0.9, lineHeight: 1.8, marginBottom: '2rem' }}>
            Leaderboards will be live when Imperium launches. Track rankings by rank, wealth, playtime, and more once the server goes live.
          </p>
          <div style={{ fontSize: isMobile ? '0.9rem' : '0.95rem', color: c.cream, opacity: 0.85, padding: isMobile ? '1.5rem' : '2rem', backgroundColor: `${c.gold}08`, borderRadius: theme.radius.md, border: `1px solid ${c.gold}33`, marginBottom: '2rem' }}>
            <p style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: 600 }}>Track your rank, wealth, and competitive standing</p>
            <ul style={{ margin: '0 0 1.5rem 1.5rem', padding: 0, fontSize: isMobile ? '0.85rem' : '0.9rem', lineHeight: 1.7 }}>
              <li>Real-time rank progression (I→XXV)</li>
              <li>Wealth distribution & trading volume</li>
              <li>Cosmetics rarity rankings</li>
              <li>Faction standings & community stats</li>
            </ul>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '44px', backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: theme.radius.sm, textDecoration: 'none', fontWeight: 700, transition: theme.transitions.fast }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = `0 8px 20px ${c.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
              Join Discord for Launch Updates
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
