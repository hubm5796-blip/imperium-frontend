import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Explore Imperium\'s Rome-themed features: grind-based progression, a true player economy, skill-based PvP, branching faction story, prestige eras, and persistent cosmetics.',
  alternates: { canonical: '/features' },
};

const FEATURES = [
  {
    icon: 'hammer',
    title: 'Grind-Based Progression',
    desc: 'Climb ten ranks from Plebeian to Imperator through dedication alone. No rank sales, no XP boosts — just you and the grind.',
    points: ['10 hand-tuned ranks', 'No pay-to-advance', 'Meaningful milestones'],
  },
  {
    icon: 'scale',
    title: 'True Player Economy',
    desc: 'A living marketplace where players set every price. Trade, haggle, and build merchant empires with the four Imperial currencies.',
    points: ['Player-run marketplace', 'Four currencies', 'Dynamic pricing'],
  },
  {
    icon: 'swords',
    title: 'Skill-Based PvP',
    desc: 'Enter the arena and let your reflexes rule. Balanced combat with leaderboards tracking the empire\'s greatest gladiators.',
    points: ['Balanced 1v1 & FFA', 'Kill/death tracking', 'Seasonal rewards'],
  },
  {
    icon: 'scroll',
    title: 'Branching Story',
    desc: 'Choose between four factions. Your decisions lock and unlock content, rewrite the fate of Rome, and unlock unique cosmetics.',
    points: ['Four rival factions', 'Multiple endings', 'Choice-driven content'],
  },
  {
    icon: 'crown',
    title: 'Prestige & Eras',
    desc: 'Reach Emperor, then prestige to journey through eight historical eras — from the Early Republic to the Renaissance.',
    points: ['Eight historical eras', 'Permanent prestige', 'New challenges per era'],
  },
  {
    icon: 'sparkles',
    title: 'Persistent Cosmetics',
    desc: 'Earn cosmetics through achievement and prestige. They carry across eras forever — a trophy case of your entire journey.',
    points: ['Earn, don\'t buy', 'Cross-era permanence', 'Rare prestige skins'],
  },
  {
    icon: 'shield',
    title: 'Custom Enchantments',
    desc: 'Hundreds of bespoke enchantments themed to Roman lore, from Mars\' Fury to Vulcan\'s Forge, each with real gameplay impact.',
    points: ['Roman-themed enchants', 'Deep build variety', 'No P2W enchants'],
  },
  {
    icon: 'landmark',
    title: 'Active Community',
    desc: 'A community that shapes development — vote on cosmetics, debate balance, and influence the story before launch.',
    points: ['Player-driven design', 'Regular events', 'Transparent roadmap'],
  },
];

export default function FeaturesPage() {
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
        .features {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          margin-bottom: 4rem;
        }
        .feature {
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .feature-icon {
          font-size: 1.9rem;
          width: 60px;
          height: 60px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid var(--border);
          margin-bottom: 1.1rem;
        }
        .feature-title {
          font-size: 1.3rem;
          margin-bottom: 0.6rem;
        }
        .feature-desc {
          color: var(--text-muted);
          font-size: 0.95rem;
          line-height: 1.7;
          margin-bottom: 1.25rem;
        }
        .feature-points {
          list-style: none;
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .feature-points li {
          position: relative;
          padding-left: 1.5rem;
          color: var(--text);
          font-size: 0.88rem;
          opacity: 0.9;
        }
        .feature-points li::before {
          content: '◆';
          position: absolute;
          left: 0;
          color: var(--imperium-gold);
          font-size: 0.7rem;
        }
        .cta {
          margin-top: 2rem;
        }
        .cta-inner {
          text-align: center;
          padding: clamp(2rem, 5vw, 3.5rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }
        .cta-inner h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 900;
        }
        .cta-inner p {
          color: var(--text-muted);
          max-width: 460px;
        }
        .cta-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 0.75rem;
        }
      
`} />
      {/* Page header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Features</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Built for the <span className="text-gradient-gold">long grind</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Imperium is engineered around one idea: effort should matter more than money. Here is
            everything that makes the empire run.
          </p>
        </Reveal>
      </section>

      {/* Feature grid */}
      <section className="features">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 80}>
            <article className="card card-hover feature">
              <div className="feature-icon" aria-hidden>
                {f.icon}
              </div>
              <h2 className="feature-title">{f.title}</h2>
              <p className="feature-desc">{f.desc}</p>
              <ul className="feature-points">
                {f.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </section>

      {/* CTA */}
      <section className="cta">
        <Reveal>
          <div className="card cta-inner">
            <h2>Experience it firsthand</h2>
            <p>Join the community and help shape the launch of a different kind of prison server.</p>
            <div className="cta-actions">
              <a
                href="https://discord.gg/9qdP3Uqx3q"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Join Discord
              </a>
              <Link href="/progression" className="btn btn-outline">
                See the Ranks
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      
    </SiteLayout>
  );
}