'use client';

import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function Footer() {
  return (
    <footer style={{ backgroundColor: colors.dark, borderTop: `2px solid ${colors.gold}40`, padding: '3.5rem 1.5rem 2.5rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          <div>
            <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Navigation</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Link href="/" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Home</Link>
              <Link href="/features" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Features</Link>
              <Link href="/progression" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Progression</Link>
              <Link href="/economy" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Economy</Link>
              <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Leaderboards</Link>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Community</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Link href="/faq" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>FAQ</Link>
              <Link href="/news" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>News</Link>
              <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Discord</a>
              <a href="https://www.reddit.com/r/ImperiumMC/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Reddit</a>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Account</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Link href="/login" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Login</Link>
              <Link href="/dashboard" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Dashboard</Link>
              <Link href="/link-minecraft" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Link Minecraft</Link>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Social</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <a href="https://x.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>X / Twitter</a>
              <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>YouTube</a>
              <a href="https://www.tiktok.com/@playimperium_mc" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>TikTok</a>
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Legal</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <Link href="/legal/terms" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Terms</Link>
              <Link href="/privacy" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Privacy</Link>
              <a href="mailto:support@imperiummc.net" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }}>Contact</a>
            </div>
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${colors.gold}33`, paddingTop: '2.5rem', textAlign: 'center', fontSize: '0.875rem', color: colors.cream, opacity: 0.65 }}>
          <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>© 2026 Imperium MC. All rights reserved.</p>
          <p style={{ margin: 0, fontSize: '0.8rem', letterSpacing: '0.5px' }}>Grind-Based • Rome-Themed • Zero Pay-to-Win</p>
        </div>
      </div>
    </footer>
  );
}
