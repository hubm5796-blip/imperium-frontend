'use client';

import Link from 'next/link'
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function ProgressionGuide() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const ranks = [
    { level: 1, timeEstimate: '2-4 hours', milestone: 'Learn mining basics' },
    { level: 5, timeEstimate: '15-20 hours', milestone: 'Unlock private mines' },
    { level: 10, timeEstimate: '35-45 hours', milestone: 'Access story campaigns' },
    { level: 15, timeEstimate: '60-80 hours', milestone: 'Colosseum access' },
    { level: 20, timeEstimate: '100-130 hours', milestone: 'Advanced economy' },
    { level: 25, timeEstimate: '180-220 hours', milestone: 'Full server access (Max)' },
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Progression Guide</h1>
          <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            Your complete roadmap from Level 1 to Level 25. This is grind-based progression - your time and skill matter. No shortcuts, just honest gameplay.
          </p>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem', letterSpacing: '0.3px' }}>The 25 Levels</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {ranks.map((rank, idx) => (
              <div key={idx} style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, padding: '2rem' }}>
                <h3 style={{ fontSize: isMobile ? '1.2rem' : '1.4rem', fontWeight: 700, color: c.gold, marginBottom: '1rem' }}>Level {rank.level}</h3>
                <div style={{ borderTop: `1px solid ${c.gold}33`, paddingTop: '1rem', marginTop: '1rem' }}>
                  <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.8 }}><strong>Time to reach:</strong> {rank.timeEstimate}</p>
                  <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.8, marginTop: '0.5rem' }}><strong>Milestone:</strong> {rank.milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem', letterSpacing: '0.3px' }}>How Grind Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Mining</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>Your primary income. Each rank unlocks new public mines with better ore availability and payout scaling. Higher ranks earn more per ore block. No waiting - all mines are accessible immediately at your rank.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Economy</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>You set marketplace prices. Supply and demand drive wealth. Buy low from other players, sell high. Economic skill compounds your mining earnings. True player-driven economy.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Progression Speed</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>Pure grinding: 180-220 hours to max rank. Story engagement adds 20% bonus. Private mines (convenience only) save time but don't accelerate progression. No P2W - everyone grinds the same progression curve.</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Ready to Start?</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Imperium launches late 2026. Free to play, no payment required to reach max rank. Join our community and start planning your rise to Emperor.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '1.25rem 3rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', letterSpacing: '0.3px', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${c.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Join Discord Community
            </a>
            <Link href="/features" style={{ backgroundColor: 'transparent', color: c.gold, padding: '1.25rem 3rem', border: `2.5px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', letterSpacing: '0.3px', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              View All Features
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

