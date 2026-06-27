'use client';

import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

const NavBar = () => (
  <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img src="/logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
        <span style={{ fontSize: '1rem', fontWeight: 700, color: colors.cream, letterSpacing: '0.5px' }}>Imperium MC</span>
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
        <Link href="/features" style={{ color: colors.cream, textDecoration: 'none' }}>Features</Link>
        <Link href="/why" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Why Imperium</Link>
        <Link href="/community" style={{ color: colors.cream, textDecoration: 'none' }}>Community</Link>
        <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none' }}>Shop</a>
        <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
        <Link href="/login" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
      </div>
    </div>
  </nav>
);

export default function WhyPage() {
  const reasons = [
    { title: 'Grind-Based Progression', desc: 'Hours matter, money doesn\'t. Progress through 25 ranks based on mining, fighting, and trading. Your time investment is the only currency that accelerates progress.' },
    { title: 'Rome-Themed Prison Server', desc: 'Integrated theme, not cosmetic. Ranks are Roman titles. Mines and factions fit the world. Cosmetics and rewards reinforce Roman culture.' },
    { title: 'Real Economy', desc: '25 public mines. Mine ore, set marketplace prices. Supply and demand drive wealth. Economic skill matters as much as grinding.' },
    { title: 'Zero Pay-to-Win', desc: 'No cosmetic advantages. No pay-to-skip. Money cannot accelerate progression. Your wallet does not determine your rank or wealth.' },
    { title: 'Competitive Depth', desc: 'Leaderboards track rank, wealth, mining rate, and PvP record. Multiple paths to success: pure grinding, strategic trading, arena domination, or hybrid approaches.' },
    { title: 'Evolving Content', desc: 'Seasons add story, new ranks, prestige tiers, and historical eras. 8-week launch, then continuous updates. Not a static server.' },
  ];

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      <NavBar />

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Why Imperium?</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            Progression-based prison server with zero pay-to-win. True economy. Rome theme woven into gameplay. Grind matters. Decisions matter. Money doesn't.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
          {reasons.map((r, idx) => (
            <div key={idx} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '2.5rem', transition: 'all 300ms' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 40px ${colors.gold}20`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.2px' }}>{r.title}</h3>
              <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.75, lineHeight: 1.8 }}>{r.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.2rem)', fontWeight: 900, color: colors.gold, marginBottom: '3rem', textAlign: 'center', letterSpacing: '0.3px' }}>The Imperium Philosophy</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Respect Your Time</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Progression rewards hours played, not dollars spent. Grind is intentional and rewarding.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Theme Matters</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Rome-themed from core mechanics to cosmetics. Everything connects to the world.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Economy Is Real</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Player-set prices. Supply and demand matter. Economic decisions have consequences.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Story Is Optional</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Narrative launches Season 1. Not required to progress. Those who engage earn 20% bonus.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Prestige Planned</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Season 2+: Reset progression for 1.5x earnings. 8 historical eras total.</p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', color: colors.gold, fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Player-First</div>
              <p style={{ color: colors.cream, opacity: 0.75, lineHeight: 1.7, fontSize: '0.95rem' }}>Community feedback drives roadmap. Balance patches before new content. Transparency always.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/roadmap" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1.25rem 3rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', border: 'none', cursor: 'pointer', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${colors.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              View the Roadmap
            </Link>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '1.25rem 3rem', border: `2.5px solid ${colors.gold}`, borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', cursor: 'pointer', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              Join Discord
            </a>
          </div>
        </div>
      </main>

      <footer style={{ backgroundColor: colors.dark, borderTop: `1px solid ${colors.gold}33`, padding: '2rem 1.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 Imperium MC</p>
        </div>
      </footer>
    </div>
  );
}


