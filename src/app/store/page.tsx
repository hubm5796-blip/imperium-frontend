import type { Metadata } from 'next';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';

export const metadata: Metadata = {
  title: 'Store',
  description:
    'The Imperium store sells cosmetics and convenience only — never ranks, boosters, or pay-to-win advantages. Grind is the only path to power.',
  alternates: { canonical: '/store' },
};

const STORE_URL = 'https://store.imperiummc.net/';

const PREVIEW = [
  {
    icon: 'crown',
    name: 'Imperial Cosmetics',
    desc: 'Crowns, cloaks, laurels, and auras themed to every era. Pure visual flair — no stats.',
    tag: 'Cosmetic',
  },
  {
    icon: 'palette',
    name: 'Particle Packs',
    desc: 'Stand out in the arena with custom trails, auras, and victory effects.',
    tag: 'Cosmetic',
  },
  {
    icon: 'map',
    name: 'Cell Themes',
    desc: 'Customize your prison cell with Roman, Medieval, and Renaissance decor.',
    tag: 'Cosmetic',
  },
  {
    icon: 'zap',
    name: 'Convenience',
    desc: 'Quality-of-life perks like extra vault slots and /hat access. No gameplay power.',
    tag: 'QoL',
  },
];

export default function StorePage() {
  return (
    <SiteLayout>
      <Styles css={`

        .page-head {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 3rem;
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
        .promise {
          text-align: center;
          max-width: 640px;
          margin: 0 auto 4rem;
          padding: 1rem 0.5rem 2rem;
        }
        .promise-mark {
          font-size: 2rem;
          color: var(--imperium-gold);
        }
        .promise h2 {
          font-size: clamp(1.4rem, 3vw, 1.8rem);
          font-weight: 900;
          margin: 0.5rem 0;
        }
        .promise p {
          color: var(--text-muted);
          line-height: 1.7;
        }
        .block-head {
          display: block;
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .block-title {
          font-size: clamp(1.75rem, 4vw, 2.25rem);
          font-weight: 900;
        }
        .preview {
          margin-bottom: 3.5rem;
        }
        .preview-grid {
          display: grid;
          gap: 1.25rem;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
        }
        .item {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .item-icon {
          font-size: 1.8rem;
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          border-radius: var(--radius-md);
          background: rgba(212, 175, 55, 0.1);
          border: 1px solid var(--border);
          margin-bottom: 1rem;
        }
        .item-tag {
          align-self: flex-start;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--imperium-gold);
          border: 1px solid var(--border);
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
          margin-bottom: 0.75rem;
        }
        .item-name {
          font-size: 1.15rem;
          margin-bottom: 0.5rem;
        }
        .item-desc {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.65;
        }
        .cta {
          text-align: center;
          padding: clamp(2rem, 5vw, 3.25rem);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .cta h2 {
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 900;
        }
        .cta p {
          color: var(--text-muted);
        }
        .cta-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-top: 0.75rem;
        }
      
`} />
      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Store</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Cosmetics &amp; <span className="text-gradient-gold">convenience only</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Every purchase supports development — and never buys power. Ranks, boosters, and
            advantages will never be sold here.
          </p>
        </Reveal>
      </section>

      {/* Promise banner */}
      <Reveal>
        <section className="promise">
          <div className="promise-mark" aria-hidden>
            ✦
          </div>
          <h2>Our no-pay-to-win guarantee</h2>
          <p>
            The store is reserved for cosmetics and quality-of-life perks. Progression speed and
            gameplay power are earned through play, full stop.
          </p>
        </section>
      </Reveal>

      {/* Preview grid */}
      <section className="preview">
        <Reveal className="block-head">
          <span className="eyebrow">What you&apos;ll find</span>
          <h2 className="block-title">A taste of the vault</h2>
        </Reveal>
        <div className="preview-grid">
          {PREVIEW.map((item, i) => (
            <Reveal key={item.name} delay={i * 80}>
              <article className="card card-hover item">
                <div className="item-icon" aria-hidden>
                  {item.icon}
                </div>
                <span className="item-tag">{item.tag}</span>
                <h3 className="item-name">{item.name}</h3>
                <p className="item-desc">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <Reveal>
        <section className="card cta">
          <h2>The full store is coming soon</h2>
          <p>The vault opens alongside the server launch. Get notified in our Discord.</p>
          <div className="cta-actions">
            <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Visit the Store
            </a>
            <a
              href="https://discord.gg/9qdP3Uqx3q"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Get Notified
            </a>
          </div>
        </section>
      </Reveal>

      
    </SiteLayout>
  );
}