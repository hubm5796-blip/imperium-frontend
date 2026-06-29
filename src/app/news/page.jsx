'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function NewsPage() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const posts = [
    {
      title: 'Your First 25 Levels: The Progression Guide',
      date: '2026-06-15',
      excerpt: 'Break down the progression curve. How long each level takes, optimal mining routes, cosmetic rewards at milestones, and tips for early-game wealth building.',
      full: 'Level 1 starts you off. You\'ll have access to public mines earning ~5k per hour. By Level 5, private mines unlock, doubling your earnings. Levels 10 and 15 unlock new cosmetics and higher-tier enchantments. Most players reach Level 25 in 40-80 hours depending on playstyle. Mining is passive wealth; trading is active wealth. Optimize your route.'
    },
    {
      title: 'Economy 101: Mining, Trading, Marketplace',
      date: '2026-06-10',
      excerpt: 'How the Imperium economy works. Supply and demand. Mining payouts scale with rank. Player-set marketplace prices. Strategic tips to build real wealth.',
      full: 'Economy is player-driven. You mine ore, other players buy it. Marketplace prices are set by players-no fixed economy. Smart traders buy low-tier ore when abundant and sell when supply dries up. Wealth compounds through reinvestment. Early game: focus on mining. Mid game: start trading. Late game: control supply chains. Prestige multiplies earnings 1.5x, making late-game grinding actually profitable again.'
    },
    {
      title: 'Imperium Launches-Here\'s What to Expect',
      date: '2026-06-01',
      excerpt: 'launch day guide. What\'s available at launch. 25 ranks, mining, economy, PvP, and 50+ cosmetics. What\'s coming later (story, prestige). Launch expectations and server status.',
      full: 'Week 1 includes: 25 ranks, 6 public mines, Colosseum PvP arena, 50+ cosmetics, leaderboards, zero pay-to-win. Server launches late 2026. Launch will be stable but expect balance tweaks. Week 9: story arrives (optional). Week 13+: prestige system. Cosmetics earned Day 1 carry forward forever. Economy resets are NOT planned (cosmetics persist). Community feedback drives balance patches.'
    },
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>News & Guides</h1>
          <p style={{ fontSize: '1rem', color: c.cream, opacity: 0.8 }}>
            Launch guides, economy breakdowns, and server updates.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {posts.map((post, idx) => (
            <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 15px 40px ${c.gold}22`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ fontSize: '0.85rem', color: c.gold, marginBottom: '0.75rem', fontWeight: 600 }}>
                📅 {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 900, color: c.gold, marginBottom: '1rem', margin: '0 0 1rem 0' }}>
                {post.title}
              </h2>
              <p style={{ fontSize: '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {post.excerpt}
              </p>
              <div style={{ fontSize: '0.9rem', color: c.gold, fontWeight: 600, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.opacity = '0.7'; }} onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}>
                Read More →
              </div>
              <div style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.6, marginTop: '1rem', paddingTop: '1rem', borderTop: `1px solid ${c.gold}33`, lineHeight: 1.7 }}>
                {post.full}
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '3rem', marginTop: '4rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>Stay Updated</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
            Join our Discord for launch announcements, balance updates, and community events.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.875rem 2rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', border: 'none', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 30px ${c.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Join Discord
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}

