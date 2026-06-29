'use client';
import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function Marketplace() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Marketplace (Coming at Launch)</h1>
        <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: c.cream, opacity: 0.9, lineHeight: 1.8, marginBottom: '3rem' }}>
          Trade cosmetics, rare gear, and resources with other players. Player-driven prices. Auction system. Zero admin manipulation.
        </p>

        <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2.5rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>What You'll Find Here</h2>
          <ul style={{ color: c.cream, opacity: 0.9, fontSize: '1rem', lineHeight: 1.8, marginLeft: '1.5rem' }}>
            <li>Cosmetics earned from ranks and achievements</li>
            <li>Rare gear from monster drops and mining</li>
            <li>Player-set prices (no fixed economy)</li>
            <li>Auction system for competitive bidding</li>
            <li>Trading posts for direct player exchanges</li>
            <li>Leaderboards for most valuable traders</li>
          </ul>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Ready to Trade?</h2>
          <p style={{ color: c.cream, opacity: 0.85, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Join our community to discuss economy strategy, price predictions, and trading tips.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '44px', backgroundColor: c.gold, color: c.background.secondary, padding: '0.875rem 2rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, transition: theme.transitions.fast }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = `0 10px 25px ${c.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
            Join Discord Community
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}



