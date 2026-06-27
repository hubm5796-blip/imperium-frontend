'use client';

import Link from 'next/link'
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function ProgressionGuide() {
  const ranks = [
    { level: 1, timeEstimate: '2-4 hours', milestone: 'Learn mining basics' },
    { level: 5, timeEstimate: '15-20 hours', milestone: 'Unlock private mines' },
    { level: 10, timeEstimate: '35-45 hours', milestone: 'Access story campaigns' },
    { level: 15, timeEstimate: '60-80 hours', milestone: 'Colosseum access' },
    { level: 20, timeEstimate: '100-130 hours', milestone: 'Advanced economy' },
    { level: 25, timeEstimate: '180-220 hours', milestone: 'Full server access (Max)' },
  ];

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Progression Guide</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            Your complete roadmap from Level 1 to Level 25. This is grind-based progression - your time and skill matter. No shortcuts, just honest gameplay.
          </p>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem', letterSpacing: '0.3px' }}>The 25 Levels</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {ranks.map((rank, idx) => (
              <div key={idx} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: colors.gold, marginBottom: '1rem' }}>Level {rank.level}</h3>
                <div style={{ borderTop: `1px solid ${colors.gold}33`, paddingTop: '1rem', marginTop: '1rem' }}>
                  <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.8 }}><strong>Time to reach:</strong> {rank.timeEstimate}</p>
                  <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.8, marginTop: '0.5rem' }}><strong>Milestone:</strong> {rank.milestone}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem', letterSpacing: '0.3px' }}>How Grind Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Mining</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>Your primary income. Each rank unlocks new public mines with better ore availability and payout scaling. Higher ranks earn more per ore block. No waiting - all mines are accessible immediately at your rank.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Economy</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>You set marketplace prices. Supply and demand drive wealth. Buy low from other players, sell high. Economic skill compounds your mining earnings. True player-driven economy.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Progression Speed</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>Pure grinding: 180-220 hours to max rank. Story engagement adds 20% bonus. Private mines (convenience only) save time but don't accelerate progression. No P2W - everyone grinds the same progression curve.</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Ready to Start?</h2>
          <p style={{ color: colors.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Imperium MC launches late 2026. Free to play, no payment required to reach max rank. Join our community and start planning your rise to Emperor.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1.25rem 3rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${colors.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Join Discord Community
            </a>
            <Link href="/features" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '1.25rem 3rem', border: `2.5px solid ${colors.gold}`, borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              View All Features
            </Link>
          </div>
        </div>
      </main>

      <footer style={{ backgroundColor: colors.dark, borderTop: `2px solid ${colors.gold}40`, padding: '3.5rem 1.5rem 2.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
            <div>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Navigation</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <Link href="/" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Home</Link>
                <Link href="/features" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Features</Link>
                <Link href="/progression" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Progression</Link>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Community</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Discord</a>
                <a href="https://www.reddit.com/r/ImperiumMC/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Reddit</a>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '1.25rem', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Social</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <a href="https://x.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>X / Twitter</a>
                <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>YouTube</a>
              </div>
            </div>
          </div>
          <div style={{ borderTop: `1px solid ${colors.gold}33`, paddingTop: '2.5rem', textAlign: 'center', fontSize: '0.875rem', color: colors.cream, opacity: 0.65 }}>
            <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem' }}>© 2026 Imperium MC. All rights reserved.</p>
            <p style={{ margin: 0, fontSize: '0.8rem', letterSpacing: '0.5px' }}>Grind-Based • Rome-Themed • Zero Pay-to-Win</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

