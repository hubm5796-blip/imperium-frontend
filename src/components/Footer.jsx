'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <footer style={{ backgroundColor: c.dark, borderTop: `2px solid ${c.gold}40`, padding: isMobile ? '2rem 1rem' : '3.5rem 1.5rem 2.5rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(210px, 1fr))', gap: isMobile ? '1.5rem' : '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontWeight: 700, color: c.gold, marginBottom: '1.5rem', fontSize: '0.9rem' }}>Explore</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, fontSize: '0.9rem' }}>
              <Link href="/" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Home</Link>
              <Link href="/features" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Features</Link>
              <Link href="/progression" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Progression</Link>
              <Link href="/economy" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Economy</Link>
              <Link href="/leaderboards" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Leaderboards</Link>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: c.gold, marginBottom: '1.5rem', fontSize: '0.9rem' }}>Community</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, fontSize: '0.9rem' }}>
              <Link href="/faq" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>FAQ</Link>
              <Link href="/news" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>News</Link>
              <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Discord</a>
              <a href="https://www.reddit.com/r/ImperiumMC/" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Reddit</a>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: c.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Account</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, fontSize: '0.9rem' }}>
              <Link href="/login" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Login</Link>
              <Link href="/dashboard" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Dashboard</Link>
              <Link href="/link-minecraft" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Link Minecraft</Link>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: c.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Social</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, fontSize: '0.9rem' }}>
              <a href="https://x.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>X / Twitter</a>
              <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>YouTube</a>
              <a href="https://www.tiktok.com/@playimperium_mc" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>TikTok</a>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: c.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Legal</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0, fontSize: '0.9rem' }}>
              <Link href="/legal/terms" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Terms</Link>
              <Link href="/privacy" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Privacy</Link>
              <Link href="/contact" style={{ color: c.cream, textDecoration: 'none', opacity: 0.85, display: 'flex', alignItems: 'center', minHeight: '44px', padding: '0.5rem 0' }}>Contact</Link>
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${c.gold}33`, paddingTop: '2.5rem', textAlign: 'center' }}>
          <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem', color: c.cream, opacity: 0.75 }}>© 2026 Imperium. All rights reserved.</p>
          <p style={{ margin: 0, fontSize: '0.8rem', letterSpacing: '0.5px', color: c.cream, opacity: 0.65 }}>Grind-Based • Rome-Themed • Zero Pay-to-Win</p>
        </div>
      </div>
    </footer>
  );
}
