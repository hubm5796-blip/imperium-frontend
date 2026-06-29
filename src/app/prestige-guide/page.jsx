'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';

const c = theme.colors;

const NavBar = () => (
  <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: c.dark, borderBottom: `1px solid ${c.border}`, padding: '1rem 1.5rem' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img src="/logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
        <span style={{ fontSize: '1rem', fontWeight: 700, color: c.cream, letterSpacing: '0.5px' }} >Imperium MC</span>
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
        <Link href="/features" style={{ color: c.cream, textDecoration: 'none' }}>Features</Link>
        <Link href="/why" style={{ color: c.cream, textDecoration: 'none' }}>Why Imperium</Link>
        <Link href="/roadmap" style={{ color: c.cream, textDecoration: 'none' }}>Roadmap</Link>
        <Link href="/faq" style={{ color: c.cream, textDecoration: 'none' }}>FAQ</Link>
        <Link href="/community" style={{ color: c.cream, textDecoration: 'none' }}>Community</Link>
        <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none' }}>Shop</a>
        <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
        <Link href="/login" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
      </div>
    </div>
  </nav>
);

export default function PrestigeGuidePage() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh' }}>
      <NavBar />

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: isMobile ? '1.75rem' : '3rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>The Prestige System</h1>
          <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: c.cream, opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
            What happens when you reach Level 25. How prestige resets work. What you gain and keep.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>When Does It Launch?</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              Prestige launches Week 13+ (Season 2, early 2027). You must reach Level 25 first. Prestige is not available at launch-it's a post-feature.
            </p>
          </div>

          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>What Is Prestige?</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              Prestige is a second progression path. When you prestige, your rank resets to I (Legionnaire) but you enter a new tier (Prestige 1, 2, 3... up to 8). Higher prestige multiplies earnings.
            </p>
          </div>

          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>What Carries Over?</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              All cosmetics earned stay equipped forever. Your rank resets, but cosmetics persist. Story progress resets for new branches. Economy resets are NOT planned.
            </p>
          </div>

          
          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>What Do You Gain?</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              1.5x earnings multiplier for all mining. Prestige-exclusive cosmetics. New story branches. Higher leaderboard tier. Status and bragging rights. Grind is harder but rewards are multiplied.
            </p>
          </div>

          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Historical Eras</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              8 prestige tiers = 8 historical eras (Republic → Ottoman). Each era gets unique cosmetics, lore, and story branches. Prestige 1 launches Week 13. Others roll out monthly.
            </p>
          </div>

          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Prestige Scaling</h3>
            <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6 }}>
              P0: 1x earnings. P1: 1.5x. P2: 2x. P3: 2.5x... Each tier harder but increasingly rewarding. Late prestige tiers designed for veteran grinders.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem', textAlign: 'center' }}>Prestige Progression Chart</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {[
              { tier: '(P0)', ranks: 'I-XXV', multiplier: '1.0x', era: 'N/A' },
              { tier: 'Prestige 1 (P1)', ranks: 'I-XXV', multiplier: '1.5x', era: 'Republic' },
              { tier: 'Prestige 2 (P2)', ranks: 'I-XXV', multiplier: '2.0x', era: 'Imperial' },
              { tier: 'Prestige 3 (P3)', ranks: 'I-XXV', multiplier: '2.5x', era: 'Medieval' },
              { tier: 'Prestige 4+ (P4-P7)', ranks: 'I-XXV', multiplier: '3.0x-4.0x', era: 'Ottoman+' },
            ].map((row, idx) => (
              <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '1.5rem' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>{row.tier}</div>
                <div style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, marginBottom: '0.5rem' }}>Ranks: {row.ranks}</div>
                <div style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, marginBottom: '0.5rem' }}>Multiplier: {row.multiplier}</div>
                <div style={{ fontSize: '0.85rem', color: c.gold, fontWeight: 600 }}>Era: {row.era}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem', textAlign: 'center' }}>The Prestige Decision</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '900px', margin: '0 auto' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#22c55e', marginBottom: '1rem' }}>Why Prestige?</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  'Multiplied earnings (1.5x - 4x)',
                  'New cosmetics & skins',
                  'Higher leaderboard status',
                  'Fresh progression challenge',
                  'Access to story tier 2+',
                  'Community recognition',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', fontSize: '0.95rem', color: c.cream }}>
                    <span style={{ color: '#22c55e', fontWeight: 700 }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ef4444', marginBottom: '1rem' }}>Why Stay?</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  'No pressure to reset',
                  'Level 25 is peak',
                  'Relaxed endgame play',
                  'Cosmetics never reset',
                  'Story optional',
                  'Pure grind if preferred',
                ].map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', fontSize: '0.95rem', color: c.cream }}>
                    <span style={{ color: '#ef4444', fontWeight: 700 }}>✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p style={{ textAlign: 'center', fontSize: '0.95rem', color: c.cream, opacity: 0.7, marginTop: '2rem' }}>
            Prestige is optional. No season pass. No battle pass. No pressure. Pure choice.
          </p>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>More Questions?</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
            Check the FAQ or join Discord for detailed prestige strategy discussions.
          </p>
          <Link href="/faq" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.875rem 2rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', border: 'none', cursor: 'pointer', marginRight: '1rem' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${c.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Read FAQ
          </Link>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: 'transparent', color: c.gold, padding: '0.875rem 2rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            Join Discord
          </a>
        </div>
      </main>

      <footer style={{ backgroundColor: c.dark, borderTop: `1px solid ${c.border}`, padding: '2rem 1.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 Imperium</p>
        </div>
      </footer>
    </div>
  );
}

