'use client';

import { useState } from 'react';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = {
  gold: '#d4a54f',
  dark: '#0f0e0c',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
};

export default function FAQPage() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: 'When does Imperium launch?',
      answer: 'Late 2026. We are currently in development with our Discord community shaping the launch. Join to get updates and influence the game design.'
    },
    {
      question: 'Is Imperium pay-to-win?',
      answer: 'No. Absolutely zero pay-to-win. Cosmetics are earned through gameplay. Grind determines wealth, not real money. Our economy is player-driven with no admin price manipulation.'
    },
    {
      question: 'What does prestige do?',
      answer: 'Prestige resets your rank back to I, but you earn 1.5x money in the next cycle. All cosmetics you owned stay equipped. You unlock a new historical era with new cosmetics. Prestige cycles are designed to give endgame players long-term progression.'
    },
    {
      question: 'How long does it take to reach max rank?',
      answer: 'Approximately 80-100 hours to reach Rank XXV (Consul). Playtime varies by mining efficiency, marketplace trading, and pvp activity. Grinding harder and smarter gets you there faster.'
    },
    {
      question: 'Do I lose cosmetics when I prestige?',
      answer: 'No. Cosmetics are permanent. They carry forward to every prestige cycle. You accumulate them across 8 historical eras. By end-game, players have 100+ cosmetics to mix and match.'
    },
    {
      question: 'Can I reset my progress without prestiging?',
      answer: 'Yes. You can reset your progress at any time without prestige bonuses. Prestige is optional. Some players may prefer staying at max rank without resetting.'
    },
    {
      question: 'Is there PvP?',
      answer: 'Yes. The Colosseum is our PvP arena. Tournaments reward cosmetics and currency. PvP is skill-based, not pay-to-win. Cosmetics are purely cosmetic and do not affect combat stats.'
    },
    {
      question: 'Can I play offline or solo?',
      answer: 'No. Imperium is multiplayer-only. The player-driven economy and faction system require an active community. But story mode can be experienced solo at your own pace.'
    },
    {
      question: 'How many players are expected at launch?',
      answer: 'Launch will start with our Discord community and grow organically. We are not aiming for massive concurrent numbers; we want deep, engaged players.'
    },
    {
      question: 'What is the story about?',
      answer: '4 factions (Imperial, Republican, Underclass, Merchant) compete for Rome\'s future. Your choices at ranks 5, 10, 15, 20, 25 affect which factions survive, story outcomes, and endings. There are 10+ story branches and 3-4 unique endings per prestige cycle.'
    },
    {
      question: 'Is the story required?',
      answer: 'Story is optional. Pure grinders can ignore narrative and focus on economy/pvp. Story players get +20% earnings bonus. Both playstyles are supported.'
    },
    {
      question: 'How often are balance updates?',
      answer: 'Regularly. Economy health is monitored weekly. Major changes are voted on by the Discord community. Transparency is core to our philosophy; no surprise nerfs or pay-to-win additions.'
    },
    {
      question: 'Can I create a guild or team?',
      answer: 'Yes. Guild/team management launches post-day-1. Teams can compete in tournaments, pool wealth, and coordinate prestige strategies. Guilds have their own leaderboard rankings.'
    },
    {
      question: 'What Minecraft version do I need?',
      answer: '1.20.4 or later (Java Edition). We are built on Paper, a high-performance Spigot fork. Console editions (Bedrock, PlayStation) are not supported.'
    },
    {
      question: 'Is there anti-cheat?',
      answer: 'Yes. Three-layer detection system: signature verification, prevention rules, and ML-based anomaly detection. Replay system records suspicious activity. We aim for < 1% false-positive rate.'
    },
    {
      question: 'What if I lose access to my Discord or Minecraft account?',
      answer: 'You can unlink and relink accounts at any time. If you lose access to both, contact staff for account recovery with identity verification.'
    },
    {
      question: 'How often do new cosmetics release?',
      answer: 'Organically. We do not have a planned calendar. Cosmetics are added when designed and implemented. New cosmetics unlock with each prestige era.'
    },
    {
      question: 'Can I see cosmetics before launch?',
      answer: 'Yes. We share WIP cosmetics in Discord as they are designed. Founding members vote on designs. Transparency about what is being built is part of our culture.'
    },
    {
      question: 'Is there a cap on ranks or progression?',
      answer: 'Eventually we scale to Rank C (100) across 8 eras. Initial launch is I-XXV (25 ranks). Prestige cycles let players extend progression indefinitely with cosmetic accumulation.'
    },
    {
      question: 'Who can I contact for support?',
      answer: 'Join our Discord: https://discord.gg/9qdP3Uqx3q. Support tickets and appeals are handled in Discord. We respond within 24 hours for most issues.'
    },
  ];

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', width: '100%', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: colors.gold, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: '1rem', color: colors.cream, opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
            Everything you need to know about Imperium. Can'"'"'t find your answer? Join Discord.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: colors.charcoal,
                border: `1px solid ${colors.gold}33`,
                borderRadius: '8px',
                overflow: 'hidden',
                transition: 'all 200ms',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.gold;
                e.currentTarget.style.boxShadow = `0 8px 20px ${colors.gold}15`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `${colors.gold}33`;
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <button
                onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: colors.cream,
                  cursor: 'pointer',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 200ms',
                  fontSize: '1rem',
                  fontWeight: 600,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = `${colors.gold}08`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <span style={{ color: colors.gold, fontWeight: 700 }}>{faq.question}</span>
                <span style={{ color: colors.gold, fontSize: '1.3rem', fontWeight: 900, minWidth: '1.5rem', textAlign: 'center' }}>
                  {expandedIndex === idx ? '−' : '+'}
                </span>
              </button>

              {expandedIndex === idx && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', borderTop: `1px solid ${colors.gold}33` }}>
                  <p style={{ color: colors.cream, opacity: 0.85, margin: 0, fontSize: '0.95rem', lineHeight: 1.7 }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem', marginTop: '4rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem', marginTop: 0, fontFamily: 'Georgia, serif' }}>
            Still have questions?
          </h2>
          <p style={{ color: colors.cream, opacity: 0.8, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Join our Discord community. We answer questions in real-time and value player feedback.
          </p>
          <a
            href="https://discord.gg/9qdP3Uqx3q"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              backgroundColor: colors.gold,
              color: colors.charcoal,
              padding: '0.75rem 2rem',
              borderRadius: '6px',
              textDecoration: 'none',
              fontWeight: 700,
              transition: 'all 200ms',
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = `0 12px 30px ${colors.gold}55`;
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            Join Discord
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
