'use client';

import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function FAQPage() {
  const faqs = [
    { q: 'What is Imperium MC?', a: 'Imperium is a Rome-themed OP prison server with grind-based progression, true economy mechanics, and zero pay-to-win.' },
    { q: 'Is the server free?', a: 'Yes, completely free. All progression achieved without spending money.' },
    { q: 'When does Imperium launch?', a: 'Late 2026. Join Discord to stay updated.' },
    { q: 'How long to max level?', a: 'Estimated 180-220 hours to reach Level 25.' },
    { q: 'Is there PvP?', a: 'Yes, the Colosseum offers skill-based PvP and ranked arena fights.' },
    { q: 'Can I play solo?', a: 'Absolutely. Play solo or join a gang. Both playstyles are viable.' },
    { q: 'What is the Rome theme?', a: 'Mines are Roman labor systems. Currency is Denarii. Arena is the Colosseum. Story content features Roman factions and history.' },
    { q: 'Will there be story?', a: 'Yes, Season 1 launches weeks 9-12 with story campaigns and NPC factions.' },
    { q: 'How do I join?', a: 'Discord: discord.gg/9qdP3Uqx3q. Follow us on social media for updates.' },
    { q: 'What makes Imperium different?', a: 'Story-driven progression, true economy, zero P2W, Rome immersion, and skill-based PvP.' },
  ];

  const borderStyle = { borderColor: colors.gold + '33' };

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>FAQ</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>Everything you need to know about Imperium MC</p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          {faqs.map((faq, idx) => (
            <div key={idx} style={{ marginBottom: '2.5rem', backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem', letterSpacing: '0.2px' }}>{faq.q}</h3>
              <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.8, lineHeight: 1.8 }}>{faq.a}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem', backgroundColor: colors.gold + '08', border: '1px solid ' + colors.gold + '33', borderRadius: '16px', padding: '2.5rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginBottom: '1rem' }}>Still have questions?</h2>
          <p style={{ color: colors.cream, opacity: 0.8, marginBottom: '2rem' }}>Join Discord to chat with players and staff</p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1rem 2.5rem', borderRadius: '8px', textDecoration: 'none', fontWeight: 700, fontSize: '0.95rem', display: 'inline-block', cursor: 'pointer' }}>Join Discord</a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
