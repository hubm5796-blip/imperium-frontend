'use client';

import Link from 'next/link'
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function EconomyBasics() {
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
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Economy Basics</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
            How Imperium's economy works. Mining earnings, marketplace trading, and wealth progression explained. Everything you need to know.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem', marginBottom: '5rem' }}>
          {economyPillars.map((pillar, idx) => (
            <div key={idx} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '2.5rem', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 25px 50px ${colors.gold}25`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.3px' }}>{pillar.title}</h3>
              <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.85, marginBottom: '1.25rem', fontWeight: 500 }}>{pillar.description}</p>
              <p style={{ fontSize: '0.9rem', color: colors.cream, opacity: 0.65, lineHeight: 1.7, borderTop: `1px solid ${colors.gold}33`, paddingTop: '1rem', marginTop: '1rem' }}><strong>Example:</strong> {pillar.example}</p>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '3rem', letterSpacing: '0.3px' }}>Frequently Asked Questions</h2>
          <div style={{ display: 'grid', gap: '2rem' }}>
            {faqs.map((faq, idx) => (
              <div key={idx}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>{faq.question}</h3>
                <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.8, lineHeight: 1.8 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '16px', padding: '3.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Ready to Start Trading?</h2>
          <p style={{ color: colors.cream, opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7, fontSize: '0.95rem' }}>
            Join our community and start learning economic strategies with other players. Imperium's economy rewards both grinders and traders. Find your path to wealth.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1.25rem 3rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 20px 50px ${colors.gold}50`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Join Discord
            </a>
            <Link href="/progression" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '1.25rem 3rem', border: `2.5px solid ${colors.gold}`, borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', transition: 'all 300ms', display: 'inline-block', letterSpacing: '0.3px' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.transform = 'none'; }}>
              View Progression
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
                <Link href="/economy" style={{ color: colors.cream, textDecoration: 'none', opacity: 0.85 }} onMouseEnter={e => e.target.style.opacity = '1'} onMouseLeave={e => e.target.style.opacity = '0.85'}>Economy</Link>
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

