import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import { CURRENCIES } from '@/lib/gamedata';
import Styles from '@/components/Styles';

export const metadata: Metadata = {
  title: 'Economy — Four Currencies, One Empire',
  description:
    'The Imperium economy explained: Denarius (trade), Auctoritas (influence), Civitas (civic), and Aureus (prestige). A player-driven marketplace with zero pay-to-win.',
  alternates: { canonical: '/economy' },
};

const FLOW = [
  {
    n: '01',
    title: 'Grind to earn',
    desc: 'Mine blocks, win PvP, complete quests and contribute to the community. Each activity pays in a specific currency.',
  },
  {
    n: '02',
    title: 'Trade freely',
    desc: 'Spend Denarius on the player-run marketplace. Prices are set entirely by players — supply and demand, not the store.',
  },
  {
    n: '03',
    title: 'Wield influence',
    desc: 'Auctoritas and Civitas unlock access to rare items, story branches, and civic perks you can\'t buy with money.',
  },
  {
    n: '04',
    title: 'Prestige with Aureus',
    desc: 'Milestone achievements grant Aureus, the prestige coin spent on cosmetics and era-locked exclusives.',
  },
];

export default function EconomyPage() {
  return (
    <SiteLayout>
      <Styles css={`

        .page-head {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 3.5rem;
        }
        .page-title {
          font-size: clamp(2.25rem, 6vw, 3.5rem);
          font-weight: 900;
          margin-bottom: 1rem;
        }
        .page-lead {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.75;
        }
        .currencies {
          display: grid;
          gap: 1.5rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
          margin-bottom: 4.5rem;
        }
        .currency {
          border-top: 3px solid var(--imperium-gold);
          display: flex;
          flex-direction: column;
        }
        .currency-top {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 1rem;
        }
        .currency-icon {
          font-size: 2rem;
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.08);
          border: 1px solid var(--border);
        }
        .currency-name {
          font-size: 1.5rem;
          font-weight: 800;
        }
        .currency-desc {
          color: var(--text-muted);
          line-height: 1.7;
          font-size: 0.95rem;
          margin-bottom: 1.25rem;
          flex: 1;
        }
        .currency-chip {
          align-self: flex-start;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          border: 1px solid;
        }
        .block-head {
          display: block;
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .block-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 900;
        }
        .flow {
          margin-bottom: 4rem;
        }
        .flow-grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
        }
        .flow-n {
          font-family: var(--font-display);
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--imperium-gold);
          opacity: 0.5;
          margin-bottom: 0.5rem;
        }
        .flow-title {
          font-size: 1.15rem;
          margin-bottom: 0.5rem;
        }
        .flow-desc {
          color: var(--text-muted);
          font-size: 0.92rem;
          line-height: 1.7;
        }
        .promise {
          text-align: center;
          padding: clamp(2rem, 5vw, 3.25rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }
        .promise-mark {
          font-size: 2.5rem;
          color: var(--imperium-gold);
        }
        .promise h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 900;
        }
        .promise p {
          color: var(--text-muted);
          max-width: 560px;
          line-height: 1.75;
        }
        .promise-cta {
          margin-top: 0.75rem;
        }
      
`} />
      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Economy</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Four currencies,<br />
            <span className="text-gradient-gold">one living empire</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            A player-driven economy where wealth flows from work — not wallets. Every coin is
            earned, and nothing in the store grants purchasing power.
          </p>
        </Reveal>
      </section>

      {/* Currency cards */}
      <section className="currencies">
        {CURRENCIES.map((cur, i) => (
          <Reveal key={cur.key} delay={(i % 2) * 90}>
            <article className="card card-hover currency" style={{ borderTopColor: cur.accent }}>
              <div className="currency-top">
                <span className="currency-icon" aria-hidden>
                  {cur.icon}
                </span>
                <h2 className="currency-name" style={{ color: cur.accent }}>
                  {cur.name}
                </h2>
              </div>
              <p className="currency-desc">{cur.description}</p>
              <span className="currency-chip" style={{ borderColor: cur.accent }}>
                {cur.key}
              </span>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Flow */}
      <section className="flow">
        <Reveal className="block-head">
          <span className="eyebrow">How it flows</span>
          <h2 className="block-title">From grind to glory</h2>
        </Reveal>
        <div className="flow-grid">
          {FLOW.map((step, i) => (
            <Reveal key={step.n} delay={i * 80}>
              <div className="card card-hover flow-step">
                <div className="flow-n">{step.n}</div>
                <h3 className="flow-title">{step.title}</h3>
                <p className="flow-desc">{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Promise */}
      <Reveal>
        <section className="promise card">
          <div className="promise-mark" aria-hidden>
            ✦
          </div>
          <h2>Our no-pay-to-win promise</h2>
          <p>
            The store will only ever sell cosmetics and convenience — ranks, boosters, or gameplay
            advantages will never be for sale. Grind is the only path to power, and it always will be.
          </p>
          <div className="promise-cta">
            <Link href="/store" className="btn btn-outline">
              What&apos;s in the store
            </Link>
          </div>
        </section>
      </Reveal>

      
    </SiteLayout>
  );
}