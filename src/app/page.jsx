'use client';

import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function LandingPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <section style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'linear-gradient(135deg, #1a1917 0%, #0f0e0c 100%)' }}>
        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', maxWidth: '950px', padding: '3rem 2rem' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, color: colors.gold, letterSpacing: '2.5px', marginBottom: '2rem', textTransform: 'uppercase', backgroundColor: `${colors.gold}20`, display: 'inline-block', padding: '0.625rem 1.25rem', borderRadius: '999px', border: `1px solid ${colors.gold}40` }}>Season 1 Coming Soon</div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 10vw, 6rem)', fontWeight: 900, marginBottom: '2.5rem', color: colors.gold, lineHeight: 1.05, letterSpacing: '1px' }}>Build Your Empire</h1>

          <p style={{ fontSize: 'clamp(1.05rem, 2.5vw, 1.35rem)', marginBottom: '3.5rem', lineHeight: 1.8, color: colors.cream, maxWidth: '750px', margin: '0 auto 3.5rem', opacity: 0.95 }}>
            Unlike mainstream prison servers, Imperium rewards grind with true economy mechanics. Rome-themed progression with real player-driven markets. Zero pay-to-win. True progression system.
          </p>

          <div style={{ display: 'flex', gap: '1.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            <Link href="/features" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1.25rem 3rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', cursor: 'pointer', border: 'none', letterSpacing: '0.5px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${colors.gold}55`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Play Now (Free)
            </Link>
            <Link href="/roadmap" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '1.25rem 3rem', border: `2.5px solid ${colors.gold}`, borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', cursor: 'pointer', letterSpacing: '0.5px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}20`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              View Roadmap
            </Link>
          </div>

          <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', fontSize: '0.95rem', color: colors.cream, flexWrap: 'wrap', marginTop: '4rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold }}>25</div>
              <div style={{ fontSize: '0.85rem', opacity: 0.7, letterSpacing: '0.5px', fontWeight: 500 }}>Levels</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold }}>8</div>
              <div style={{ fontSize: '0.85rem', opacity: 0.7, letterSpacing: '0.5px', fontWeight: 500 }}>Historical Eras</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold }}>0%</div>
              <div style={{ fontSize: '0.85rem', opacity: 0.7, letterSpacing: '0.5px', fontWeight: 500 }}>Pay-to-Win</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}


