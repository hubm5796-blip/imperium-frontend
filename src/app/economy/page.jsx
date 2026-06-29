'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function EconomyBasics() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const economyPillars = [
    {
      title: 'Mining Income',
      description: 'Each level has access to 25 public mines. Higher levels earn more denarii per ore block. All mines scale to your level. No waiting, no competition for resources.',
      example: 'Level 1 earns 5 denarii per ore. Level 25 earns 500+ denarii per ore.',
    },
    {
      title: 'Marketplace Trading',
      description: 'You set your own prices. Buy ore/items from other players at low prices, process or resell them at higher prices. Economic skill compounds with mining.',
      example: 'Buy ore at 10 denarii, sell processed ore at 25 denarii. Profit depends on your trading timing.',
    },
    {
      title: 'Wealth Progression',
      description: 'Higher ranks unlock better mines and higher payouts. As you progress, your income scales exponentially. Wealth comes from time investment, not money spent.',
      example: 'Level 5: 50 denarii/min grinding. Level 20: 500+ denarii/min grinding.',
    },
    {
      title: 'No Pay-to-Win',
      description: 'Every player grinds the same progression curve. Private mines are convenience only - same earnings as public mines, just no interruptions. No rank skips, no money shortcuts.',
      example: 'Someone who pays $100 progresses at the exact same rate as someone who pays $0.',
    },
  ];

  const faqs = [
    {
      question: 'How much does it cost to reach max level?',
      answer: '$0. Completely free. You earn wealth through grinding - mining ore and trading on the marketplace. Zero payment required to reach Level 25.',
    },
    {
      question: 'Can I make money faster by paying?',
      answer: 'No. Private mines cost money but earn the exact same rate as free public mines. They\'re pure convenience. True grinders use public mines and compete on the economy.',
    },
    {
      question: 'What\'s the point of the marketplace?',
      answer: 'Economic opportunity. If you understand supply/demand, you can buy items low and sell high - compounding your mining income. Smart trading makes more money than pure grinding.',
    },
    {
      question: 'How do levels affect mining income?',
      answer: 'Each level unlocks new mines with better ore availability and higher payouts. Level 1 might earn 5 denarii/ore. Level 25 earns 500+ denarii/ore. Your income scales with progression.',
    },
    {
      question: 'Is the economy sustainable long-term?',
      answer: 'Yes. We monitor inflation closely. Money sinks (cosmetics, enchants, PvP wagers) remove wealth. Mining payouts scale to maintain healthy player wealth. No shortcuts = stable economy.',
    },
  ];

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: isMobile ? '1.75rem' : 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Economy Basics</h1>
          <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            How Imperium's economy works. Mining earnings, marketplace trading, and wealth progression explained. Everything you need to know.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
          {economyPillars.map((pillar, idx) => (
            <div key={idx} style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 25px 50px ${c.gold}25`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <h3 style={{ fontSize: isMobile ? '1.15rem' : '1.35rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.3px' }}>{pillar.title}</h3>
              <p style={{ fontSize: isMobile ? '0.9rem' : '0.95rem', color: c.cream, opacity: 0.85, marginBottom: '1.25rem', fontWeight: 500 }}>{pillar.description}</p>
              <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.65, lineHeight: 1.7, borderTop: `1px solid ${c.gold}33`, paddingTop: '1rem', marginTop: '1rem' }}><strong>Example:</strong> {pillar.example}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '3rem', letterSpacing: '0.3px' }}>Frequently Asked Questions</h2>
          <div style={{ display: 'grid', gap: '2rem' }}>
            {faqs.map((faq, idx) => (
              <div key={idx}>
                <h3 style={{ fontSize: isMobile ? '1rem' : '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>{faq.question}</h3>
                <p style={{ fontSize: isMobile ? '0.9rem' : '0.95rem', color: c.cream, opacity: 0.8, lineHeight: 1.8 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 900, color: c.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Ready to Start Trading?</h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontSize: isMobile ? '0.9rem' : '0.95rem' }}>
            Join our community and start learning economic strategies with other players. Imperium's economy rewards both grinders and traders. Find your path to wealth.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '1.25rem 3rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.3px', minHeight: '44px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${c.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Join Discord
            </a>
            <Link href="/progression" style={{ backgroundColor: 'transparent', color: c.gold, padding: '1.25rem 3rem', border: `2.5px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: theme.transitions.normal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', letterSpacing: '0.3px', minHeight: '44px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              View Progression
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

