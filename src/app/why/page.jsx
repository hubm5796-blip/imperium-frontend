'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function WhyImperiumPage() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1200px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
            Why Imperium?
          </h1>
          <p style={{ fontSize: '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            Prison servers are dominated by grind-first, pay-to-win clones. Imperium is different: story-driven, economy-first, truly free.
          </p>
        </div>

        {/* vs Competition */}
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              {
                title: 'vs. TalonMC',
                issues: ['Pure grind, no story', 'Cosmetic+ perks (P2W)', 'Static progression', 'Admin-controlled prices'],
                imperium: ['Story layer with endings', '0% pay-to-win cosmetics', '8 prestige eras', 'Player-driven economy']
              },
              {
                title: 'vs. Purple Prison',
                issues: ['Grind-focused only', 'Cosmetics lost on prestige', 'Minimal worldbuilding', 'Limited replayability'],
                imperium: ['Story + grind balance', 'Cosmetics stack forever', 'Roman history immersion', '10+ story branches']
              },
              {
                title: 'vs. ManaCube',
                issues: ['Pay-to-win minigames', 'Scattered progression', 'Shallow economy', 'No long-term goal'],
                imperium: ['Skill-based tournaments', 'Focused rank system', 'Exponential progression', 'Infinite prestige']
              }
            ].map((comp, idx) => (
              <div key={idx} style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
                  {comp.title}
                </h3>
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: c.cream, opacity: 0.7, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    They have
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {comp.issues.map((issue, i) => (
                      <li key={i} style={{ color: c.cream, opacity: 0.6, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        ✗ {issue}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, color: c.gold, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    We have
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {comp.imperium.map((feat, i) => (
                      <li key={i} style={{ color: c.gold, fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        ✓ {feat}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Core Pillars */}
        <section style={{ marginBottom: '4rem', backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '2rem', fontFamily: 'Georgia, serif' }}>
            Our Core Pillars
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem' }}>
            {[
              {
                title: 'True Economy',
                desc: 'Players set prices. No admin manipulation. Grind = wealth, not money = power.'
              },
              {
                title: 'Story Matters',
                desc: '10+ branches, NPC deaths, multiple endings. Your choices reshape Rome forever.'
              },
              {
                title: 'Cosmetics Forever',
                desc: 'Earn once, keep always. Prestige cycles add new cosmetics, never remove old ones.'
              },
              {
                title: 'Transparent Dev',
                desc: 'No surprise updates. Community votes on balance. Founding members shape everything.'
              },
              {
                title: 'Zero Pay-to-Win',
                desc: 'Cosmetics earned through gameplay. Real money = nothing. Ever.'
              },
              {
                title: 'Skill-Based PvP',
                desc: 'Colosseum tournaments reward cosmetics + currency. Combat is fair, fights matter.'
              }
            ].map((pillar, idx) => (
              <div key={idx} style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '0.75rem', fontFamily: 'Georgia, serif' }}>
                  {pillar.title}
                </h3>
                <p style={{ color: c.cream, opacity: 0.8, fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Progression Philosophy */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '2rem', fontFamily: 'Georgia, serif' }}>
            Progression Philosophy
          </h2>
          <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                  Most Prison Servers
                </div>
                <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                  Race to max rank. Reset? You lose everything. Prestige once, then... what? Game ends. New players watch veterans dominate leaderboards forever.
                </p>
              </div>
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: c.gold, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                  Imperium
                </div>
                <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.7, margin: 0 }}>
                  Multiple playstyles succeed: pure grinders, story-focused, economy-focused, PvP-focused. Cosmetics accumulate, prestiges refresh gameplay. Veterans earn 1.5x in new eras. New players join at any time, compete on their own curve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Community */}
        <section style={{ marginBottom: '4rem', backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
            Community-Driven Design
          </h2>
          <p style={{ color: c.cream, opacity: 0.8, fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto 2rem' }}>
            Imperium isn't launched yet. Our community is actively voting on cosmetics, debating economy balance, and shaping story endings. Join Discord to help shape the game. Your voice matters before launch.
          </p>
          <a
            href="https://discord.gg/9qdP3Uqx3q"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              backgroundColor: c.gold,
              color: c.charcoal,
              padding: '1rem 2.5rem',
              borderRadius: theme.radius.md,
              textDecoration: 'none',
              fontWeight: 700,
              transition: theme.transitions.fast,
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-4px)';
              e.target.style.boxShadow = `0 12px 30px ${c.gold}55`;
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Become a Founder
          </a>
        </section>

        {/* CTA */}
        <section style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/roadmap" style={{
              backgroundColor: c.gold, color: c.charcoal, padding: '1rem 2.5rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, transition: theme.transitions.fast, display: 'inline-block',
            }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-4px)'; e.target.style.boxShadow = `0 12px 30px ${c.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
              View Roadmap
            </Link>
            <Link href="/faq" style={{
              backgroundColor: 'transparent', color: c.gold, padding: '1rem 2.5rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, transition: theme.transitions.fast, display: 'inline-block',
            }} onMouseEnter={(e) => { e.target.style.backgroundColor = `${c.gold}15`; e.target.style.transform = 'translateY(-4px)'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)'; }}>
              Read FAQ
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


