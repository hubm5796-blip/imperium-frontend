import type { Metadata } from 'next';
import RomanPage from '@/components/RomanPage';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about Imperium: what it is, how progression works, whether it is pay-to-win, the four currencies, and how to join the beta.',
  alternates: { canonical: '/faq' },
};

const FAQS = [
  {
    q: 'What is Imperium?',
    a: 'Imperium is a free Rome-themed OP prison Minecraft server built around grind-based progression, a true player economy, skill-based PvP, and zero pay-to-win.',
  },
  {
    q: 'Is it pay-to-win?',
    a: 'No — and it never will be. The store sells only cosmetics and convenience. Ranks, boosters, and gameplay advantages are never for sale; grind is the only path to power.',
  },
  {
    q: 'How does progression work?',
    a: 'There are ten ranks (I–X), from Plebeian to Imperator, each themed to a mining tier from stone to netherite. Every step is earned in-game — never bought.',
  },
  {
    q: 'What are the four currencies?',
    a: 'Denarius (trade), Auctoritas (influence), Civitas (civic contribution), and Aureus (prestige). Each is earned through a different kind of effort.',
  },
  {
    q: 'When does it launch?',
    a: 'Imperium is coming in 2026. Join the Discord to follow development and get beta access as it opens.',
  },
  {
    q: 'How do I link my Discord and Minecraft?',
    a: 'Once your account is created, use the Link Discord and Link Minecraft pages in your dashboard to connect both identities.',
  },
];

export default function FaqPage() {
  return (
    <RomanPage
      eyebrow="FAQ"
      title="Questions from the"
      titleAccent="Forum"
      lead="Everything you need to know before joining the empire. Can't find your answer? Reach out on Discord."
      comingSoon={false}
    >
      <Reveal>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details key={item.q} className="card faq-item">
              <summary className="faq-q">{item.q}</summary>
              <p className="faq-a">{item.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
      <style>{`
        .faq-list { display: flex; flex-direction: column; gap: 1rem; }
        .faq-item { padding: 1.25rem 1.5rem; cursor: pointer; }
        .faq-q { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; color: var(--imperium-gold); list-style: none; display: flex; justify-content: space-between; align-items: center; }
        .faq-q::-webkit-details-marker { display: none; }
        .faq-q::after { content: '+'; color: var(--imperium-gold-dark); font-size: 1.3rem; transition: transform var(--transition); }
        .faq-item[open] .faq-q::after { transform: rotate(45deg); }
        .faq-a { color: var(--text-muted); line-height: 1.75; margin-top: 0.85rem; font-size: 0.95rem; }
      `}</style>
    </RomanPage>
  );
}
