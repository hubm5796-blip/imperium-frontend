'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

const NavBar = () => (
  <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: c.dark, borderBottom: `1px solid ${c.gold}33`, padding: '1rem 1.5rem' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img src="/Logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
        <span style={{ fontSize: '1rem', fontWeight: 700, color: c.cream, letterSpacing: '0.5px' }} >Imperium MC</span>
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
        <Link href="/features" style={{ color: c.cream, textDecoration: 'none' }}>Features</Link>
        <Link href="/why" style={{ color: c.cream, textDecoration: 'none' }}>Why Imperium</Link>
        <Link href="/roadmap" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Roadmap</Link>
        <Link href="/faq" style={{ color: c.cream, textDecoration: 'none' }}>FAQ</Link>
        <Link href="/community" style={{ color: c.cream, textDecoration: 'none' }}>Community</Link>
        <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none' }}>Shop</a>
        <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
        <Link href="/login" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
      </div>
    </div>
  </nav>
);

export default function RoadmapPage() {
  const [expandedPhase, setExpandedPhase] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const phases = [
    {
      title: 'Launch Phase',
      timeline: 'Late 2026',
      status: 'In Development',
      color: '#d4a54f',
      items: [
        '25 Roman Ranks (I-XXV)',
        '6 Public Mines with scaling payouts',
        'Private Mines unlock at high ranks',
        'Mining economy with player-set marketplace prices',
        'Colosseum PvP arena with tournaments',
        '50+ Cosmetics (skins, particles, titles)',
        '6 Enchantment types with rare drops',
        'Global leaderboards (rank, wealth, PvP)',
        'Zero pay-to-win economy',
        'Core server infrastructure and balance',
      ]
    },
    {
      title: 'Season 1 (Weeks 9-12)',
      timeline: 'Early 2027',
      status: 'Planned',
      color: '#a67c3a',
      items: [
        'Story Campaigns (optional narrative layer)',
        '4 NPC Factions (Imperial, Republican, Underclass, Merchant)',
        '10+ Story Branches with branching choices',
        '3-4 Story Endings based on faction decisions',
        'Story-Exclusive Cosmetics',
        '+20% Bonus earnings for story engagement',
        'NPC Dialogue and world-building',
        'Quest system tied to story progression',
        'Ranked Choice consequences (NPC deaths, locked factions)',
        'Seasonal balance updates based on feedback',
      ]
    },
    {
      title: 'Season 2 (Weeks 13-16)',
      timeline: '2027 Q1',
      status: 'Planned',
      color: '#7a5520',
      items: [
        'Prestige System Launch (reset for 1.5x earnings)',
        'Prestige Tier 1: Ranks 26-50',
        'Era System Tier 1: Republic Era',
        'Prestige-Exclusive Cosmetics',
        'Harder difficulty curve for prestige grinding',
        'Prestige-specific story branches',
        'Economy balance for prestige tier',
        'New leaderboard categories (prestige ranking)',
        'Community-requested balance tweaks',
      ]
    },
    {
      title: 'Seasons 3-8 (Post-2027)',
      timeline: '2027 Ongoing',
      status: 'Planned',
      color: '#5a3f18',
      items: [
        'Additional Prestige Tiers (P2-P7): 8 historical eras total',
        '8 Distinct Eras: Republic → Imperial → Medieval → Ottoman',
        'Each Prestige Tier = New era cosmetics, mechanics, lore',
        '2000 Years of Roman History progression',
        'Cosmetics accumulate across all eras (permanent)',
        'New story branches for each era',
        'Community-voted seasonal events',
        'Economy optimization for long-term inflation management',
        'Regular balance patches and content updates',
      ]
    },
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh' }}>
      <NavBar />

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>The Imperium Roadmap</h1>
          <p style={{ fontSize: '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            From launch to 8 historical eras. Transparency, balance, and community feedback drive our development.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? '1rem' : '1.75rem' }}>
          {phases.map((phase, idx) => (
            <div key={idx} style={{ backgroundColor: c.background.secondary, border: `2px solid ${phase.color}33`, borderRadius: theme.radius.lg, overflow: 'hidden', transition: theme.transitions.normal }} onMouseEnter={e => { e.currentTarget.style.borderColor = phase.color; e.currentTarget.style.boxShadow = `0 15px 40px ${phase.color}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${phase.color}33`; e.currentTarget.style.boxShadow = 'none'; }}>
              <button
                onClick={() => setExpandedPhase(expandedPhase === idx ? -1 : idx)}
                style={{
                  width: '100%',
                  padding: isMobile ? '1.5rem' : '2.5rem',
                  backgroundColor: c.background.secondary,
                  border: 'none',
                  color: c.cream,
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: theme.transitions.fast
                }}
                onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${phase.color}08`; }}
                onMouseLeave={e => { e.currentTarget.style.backgroundColor = c.background.secondary; }}
              >
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 900, color: phase.color, margin: '0 0 0.75rem 0', letterSpacing: '0.2px' }}>
                    {phase.title}
                  </h3>
                  <div style={{ display: 'flex', gap: '2rem', fontSize: '0.9rem', flexWrap: 'wrap' }}>
                    <span style={{ color: c.cream, opacity: 0.7 }}>⏱ {phase.timeline}</span>
                    <span style={{ backgroundColor: `${phase.color}33`, color: phase.color, padding: '0.35rem 1rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.2px' }}>
                      {phase.status}
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: '1.4rem', color: phase.color, transition: 'transform 200ms', fontWeight: 900 }}>
                  {expandedPhase === idx ? '−' : '+'}
                </div>
              </button>

              {expandedPhase === idx && (
                <div style={{ padding: '0 2.5rem 2.5rem 2.5rem', borderTop: `1px solid ${phase.color}33` }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {phase.items.map((item, itemIdx) => (
                      <li key={itemIdx} style={{ display: 'flex', gap: '1.25rem', marginBottom: '1rem', color: c.cream, fontSize: '0.95rem', lineHeight: 1.6 }}>
                        <span style={{ color: phase.color, fontWeight: 700, minWidth: '1.5rem', marginTop: '0.1rem' }}>✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '3.5rem', marginTop: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.2rem)', fontWeight: 900, color: c.gold, marginBottom: '3rem', textAlign: 'center', letterSpacing: '0.3px' }}>Why This Timeline?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: isMobile ? '1.5rem' : '2.5rem', maxWidth: '1000px', margin: '0 auto' }}>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>First</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                We launch core mechanics first: ranks, mining, economy, PvP. These are tested and balanced before adding story complexity.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Story Optional</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                Narrative launches Week 9, not Day 1. Grind-focused players aren't gated by story. Story players get bonuses without breaking economy.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Prestige Later</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                Prestige system launches Week 13+. Gives max-rank players reason to stay, but doesn't pressure fresh players. Cosmetics carry over permanently.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Community-Driven</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                Feedback shapes Season 1 content. Players decide what gets priority. Transparency always. No surprise pay-to-win additions.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Cosmetics Permanent</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                Earn cosmetics in any era. They never disappear when you prestige. Prestige adds NEW cosmetics; old ones stay equipped.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>Long-Term Scaling</div>
              <p style={{ color: c.cream, opacity: 0.75, lineHeight: 1.8, fontSize: '0.95rem' }}>
                8 eras represent 2000 years of Rome. Each prestige tier is a new historical epoch. Grind scales properly; economy stays healthy.
              </p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '3.5rem', marginTop: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Have Questions?</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
            Check the FAQ for launch date, progression timeline, economy details, and more.
          </p>
          <div style={{ display: 'flex', gap: isMobile ? '1rem' : '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/faq" style={{ backgroundColor: c.gold, color: c.background.secondary, padding: isMobile ? '1rem 2rem' : '1.25rem 3rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-block', border: 'none', cursor: 'pointer', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${c.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Read FAQ
            </Link>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: 'transparent', color: c.gold, padding: isMobile ? '1rem 2rem' : '1.25rem 3rem', border: `2.5px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-block', cursor: 'pointer', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              Join Discord
            </a>
          </div>
        </div>
      </main>

      <footer style={{ backgroundColor: c.dark, borderTop: `1px solid ${c.border}`, padding: isMobile ? '1.5rem 1rem' : '2rem 1.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 Imperium</p>
        </div>
      </footer>
    </div>
  );
}

