'use client';

import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useState, useEffect } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function FeaturesPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const mvpFeatures = [
    { title: '25 Levels', desc: 'Levels 1-25 at launch', details: 'Progress from Level 1 to Level 25. Each level unlocks new mines, cosmetics, and rewards. Estimated 40-80 hours to max at launch.' },
    { title: '25 Public Mines', desc: 'Scaling payouts per rank', details: '25 public mines available to all players at launch. Mine payouts scale with your rank-higher ranks earn more per ore. No mine wait times or competition. Public mines are the core grind path for all players.' },
    { title: 'Private Mines', desc: 'Convenience, not power-up', details: 'Optional private mines at paid tier. They earn at the EXACT SAME rate as public mines-scaled to your rank. Zero progression advantage. Same grind-time to max rank whether you use private or public. No pay-to-win, just convenience.' },
    { title: 'Colosseum PvP', desc: 'Arena battles for glory and gold', details: 'Spectate or participate in ranked PvP fights. Weekly tournaments with leaderboards. Pure skill-based competition.' },
    { title: 'Enchants & Rare Gear', desc: 'Valuable drops and trading', details: '50+ unique enchantments at launch. Rare armor, special pickaxes. Items have real value on the marketplace.' },
    { title: 'Cosmetics', desc: '50+ cosmetics at launch', details: 'Skins, particles, titles, and effects. Earn through rank-ups and mining. Some cosmetics prestige-exclusive (Season 2+). No gameplay advantage-pure aesthetics.' },
    { title: 'Leaderboards', desc: 'Global rankings', details: 'Real-time leaderboards by rank, wealth, mining rate, and PvP record. See where you stand against all players.' },
  ];

  const seasonOneFeatures = [
    'Story Campaigns (optional narrative layer, 20% bonus to earnings)',
    'NPC Factions (Imperial, Republican, Underclass, Merchant)',
    'Branching Choices (3-4 story endings)',
    'Story-Specific Cosmetics',
  ];

  const seasonTwoPlus = [
    'Prestige System (reset for 1.5x earnings multiplier)',
    '8 Historical Eras (Republic → Ottoman era, 2000 years)',
    'Additional Prestige Tiers (Season 2+)',
    'Era-Exclusive Cosmetics',
    'New faction content',
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Launch Features</h1>
          <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.7 }}>
            25 ranks, grind-based progression, player economy, zero pay-to-win cosmetics.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
          {mvpFeatures.map((f, idx) => (
            <div key={idx} style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '2.5rem', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 25px 50px ${c.gold}25`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>

              <h3 style={{ fontSize: isMobile ? '1.15rem' : '1.35rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.3px' }}>{f.title}</h3>
              <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.85, marginBottom: '1.25rem', fontWeight: 500 }}>{f.desc}</p>
              <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.65, lineHeight: 1.7 }}>{f.details}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>Coming Season 1 (Weeks 9-12)</h2>
          <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, marginBottom: '2rem', lineHeight: 1.7 }}>Story layer launches Week 9. Optional narrative progression with branching choices and NPC factions. Earn story-exclusive cosmetics.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.75rem' }}>
            {seasonOneFeatures.map((f, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ color: c.gold, fontWeight: 700, fontSize: '1.1rem', marginTop: '0.25rem', flexShrink: 0 }}>✓</div>
                <div style={{ fontSize: '0.95rem', color: c.cream, lineHeight: 1.6 }}>{f}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>Coming Season 2+ (Weeks 13+)</h2>
          <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, marginBottom: '2rem', lineHeight: 1.7 }}>Prestige system, new ranks (26-50), and 8 historical eras. Earn prestige-exclusive cosmetics and 1.5x earnings multipliers.</p>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.75rem' }}>
            {seasonTwoPlus.map((f, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                <div style={{ color: c.gold, fontWeight: 700, fontSize: '1.1rem', marginTop: '0.25rem', flexShrink: 0 }}>✓</div>
                <div style={{ fontSize: '0.95rem', color: c.cream, lineHeight: 1.6 }}>{f}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Ready to Grind?</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Imperium is free to play. Launch scheduled for late 2026. No payment required to progress.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
            <Link href="/roadmap" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '1rem 2.5rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', border: 'none', cursor: 'pointer', letterSpacing: '0.3px', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 15px 40px ${c.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              View Full Roadmap
            </Link>
            <Link href="/faq" style={{ backgroundColor: 'transparent', color: c.gold, padding: '1rem 2.5rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', cursor: 'pointer', letterSpacing: '0.3px', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
              Read FAQ
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


