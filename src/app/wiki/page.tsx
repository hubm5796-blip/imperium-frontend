import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { WIKI_ARTICLES, WIKI_BY_CATEGORY, type WikiArticleMeta } from '@/lib/wiki';
import { DISCORD_URL, SERVER_IP } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Wiki — The Imperium Field Manual',
  description:
    'The complete Imperium player wiki: mining, enchants, ranks & prestige, the four currencies, crates, PvP, legions, voting, cosmetics, Bedrock setup, and every command. Your guide from prisoner to god-emperor.',
  alternates: { canonical: '/wiki' },
};

const STARTER_STEPS: { n: string; title: string; desc: string }[] = [
  { n: '01', title: 'Join the realm', desc: 'Add play.imperiummc.net in multiplayer, or follow the Bedrock guide for phones and consoles.' },
  { n: '02', title: 'Mine & fill your Sarcina', desc: 'Type /mines, pick Mine I, and hold left-click. Blocks fly straight into your backpack.' },
  { n: '03', title: 'Sell with /sellall', desc: 'Convert your blocks to Denarius — the green coin you spend to rank up the cursus honorum.' },
  { n: '04', title: 'Rank up & repeat', desc: 'Type /rankup to climb. Higher ranks unlock richer mines, better enchants, and new titles.' },
];

const MUST_KNOW: { cmd: string; desc: string }[] = [
  { cmd: '/menu', desc: 'Opens the main menu — everything is one click away.' },
  { cmd: '/mines', desc: 'Teleport to a public mine to dig for blocks.' },
  { cmd: '/sellall', desc: 'Sell every block in your Sarcina, or toggle auto-sell.' },
  { cmd: '/rank', desc: 'See your rank, the next rank, and the cost to rank up.' },
  { cmd: '/next', desc: 'Tells you the single best thing to do right now.' },
  { cmd: '/help', desc: 'A full browsable help menu, in-game.' },
];

const CSS = `
  /* ── Page head ─────────────────────────────────────────────── */
  .wk-index-head {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 4rem;
  }
  .wk-index-title {
    font-size: clamp(2.4rem, 7vw, 4rem);
    font-weight: 900;
    margin-bottom: 1rem;
    line-height: 1.05;
  }
  .wk-index-lead {
    font-size: 1.12rem;
    color: var(--text-muted);
    line-height: 1.75;
  }
  .wk-ip-row {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1.5rem;
    font-family: var(--font-mono);
    font-size: 0.95rem;
    color: var(--imperium-gold-light);
  }

  /* ── Starter steps ─────────────────────────────────────────── */
  .wk-steps {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
    margin-bottom: clamp(3.5rem, 8vw, 5.5rem);
  }
  .wk-step { display: flex; flex-direction: column; gap: 0.4rem; height: 100%; }
  .wk-step-num {
    font-family: var(--font-display);
    font-size: 0.8rem;
    letter-spacing: 0.14em;
    color: var(--imperium-gold);
    font-weight: 700;
  }
  .wk-step-title { font-size: 1.1rem; font-weight: 700; color: var(--imperium-marble); }
  .wk-step-desc { color: var(--text-muted); font-size: 0.9rem; line-height: 1.6; flex: 1; }

  /* ── Must-know commands ────────────────────────────────────── */
  .wk-cmds {
    display: grid;
    gap: 0.85rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    margin-bottom: clamp(3.5rem, 8vw, 5.5rem);
  }
  .wk-cmd { display: flex; align-items: baseline; gap: 0.85rem; padding: 1rem 1.15rem; }
  .wk-cmd-code {
    font-family: var(--font-mono);
    font-size: 0.95rem;
    color: var(--imperium-gold);
    font-weight: 700;
    flex-shrink: 0;
    min-width: 92px;
  }
  .wk-cmd-desc { color: var(--text-muted); font-size: 0.88rem; line-height: 1.55; }

  /* ── Section heads ─────────────────────────────────────────── */
  .wk-sec-head {
    text-align: center;
    max-width: 680px;
    margin: 0 auto 2.5rem;
  }
  .wk-sec-title { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: 0.6rem; }
  .wk-sec-lead { color: var(--text-muted); font-size: 1rem; line-height: 1.7; }

  /* ── Article cards ─────────────────────────────────────────── */
  .wk-cat-label {
    font-family: var(--font-display);
    font-size: 0.82rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--imperium-gold);
    text-align: center;
    margin: 0 0 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  .wk-cat-label::before,
  .wk-cat-label::after {
    content: '';
    height: 1px;
    width: 60px;
    background: linear-gradient(90deg, transparent, var(--border-strong));
  }
  .wk-cat-label::after { background: linear-gradient(90deg, var(--border-strong), transparent); }
  .wk-cards {
    display: grid;
    gap: 1.25rem;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr));
    margin-bottom: clamp(2.5rem, 6vw, 4rem);
  }
  .wk-card {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 1.5rem;
    text-decoration: none;
    border-top: 3px solid var(--card-accent);
    overflow: hidden;
    transition: var(--transition);
  }
  .wk-card::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at top right, color-mix(in srgb, var(--card-accent) 16%, transparent), transparent 60%);
    opacity: 0;
    transition: opacity var(--transition);
    pointer-events: none;
  }
  .wk-card:hover {
    transform: translateY(-5px);
    border-color: var(--card-accent);
    box-shadow: 0 24px 50px -24px rgba(0, 0, 0, 0.8);
  }
  .wk-card:hover::after { opacity: 1; }
  .wk-card-icon {
    width: 56px;
    height: 56px;
    display: grid;
    place-items: center;
    border-radius: var(--radius-md);
    background: color-mix(in srgb, var(--card-accent) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--card-accent) 32%, transparent);
    color: var(--card-accent);
    margin-bottom: 1.1rem;
    position: relative;
    z-index: 1;
  }
  .wk-card-title {
    font-size: 1.35rem;
    font-weight: 800;
    color: var(--imperium-marble);
    margin-bottom: 0.4rem;
    position: relative;
    z-index: 1;
  }
  .wk-card:hover .wk-card-title { color: var(--card-accent); }
  .wk-card-blurb {
    color: var(--text-muted);
    font-size: 0.92rem;
    line-height: 1.65;
    flex: 1;
    margin-bottom: 1.1rem;
    position: relative;
    z-index: 1;
  }
  .wk-card-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-family: var(--font-display);
    font-size: 0.78rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--card-accent);
    font-weight: 700;
    position: relative;
    z-index: 1;
  }
  .wk-card-cta-arrow { transition: transform var(--transition); }
  .wk-card:hover .wk-card-cta-arrow { transform: translateX(4px); }

  /* ── Final CTA ─────────────────────────────────────────────── */
  .wk-cta {
    text-align: center;
    padding: clamp(2.25rem, 5vw, 3.5rem);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.85rem;
  }
  .wk-cta-mark { font-size: 2.4rem; color: var(--imperium-gold); }
  .wk-cta h2 { font-size: clamp(1.5rem, 3.5vw, 2.1rem); font-weight: 900; }
  .wk-cta p { color: var(--text-muted); max-width: 560px; line-height: 1.75; }
  .wk-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.6rem; }
`;

export default function WikiIndexPage() {
  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* Header */}
      <section className="wk-index-head">
        <Reveal>
          <span className="eyebrow">Imperium Wiki</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="wk-index-title">
            The <span className="text-gradient-gold">Field Manual</span>
            <br />
            of Rome
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="wk-index-lead">
            Everything you need to climb from lowly prisoner to god-emperor. Pick a topic below,
            or follow the five-minute starter path. Mine, sell, rank up, prestige, repeat.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <span className="wk-ip-row">
            <Icon name="landmark" size={16} /> {SERVER_IP}
          </span>
        </Reveal>
      </section>

      {/* Starter steps */}
      <Reveal className="wk-sec-head">
        <span className="eyebrow">First Five Minutes</span>
        <h2 className="wk-sec-title">Your path into the empire</h2>
        <p className="wk-sec-lead">
          You spawn in Rome with a pickaxe and a Sarcina. Four steps stand between you and your
          first rank-up.
        </p>
      </Reveal>
      <div className="wk-steps">
        {STARTER_STEPS.map((step, i) => (
          <Reveal key={step.n} delay={(i % 4) * 70}>
            <article className="card card-hover wk-step">
              <span className="wk-step-num">{step.n}</span>
              <h3 className="wk-step-title">{step.title}</h3>
              <p className="wk-step-desc">{step.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Must-know commands */}
      <Reveal className="wk-sec-head">
        <span className="eyebrow">The Essentials</span>
        <h2 className="wk-sec-title">Six commands every citizen knows</h2>
        <p className="wk-sec-lead">
          Memorize these and you will never be lost. Everything else is reachable from <code>/menu</code>.
        </p>
      </Reveal>
      <div className="wk-cmds">
        {MUST_KNOW.map((c, i) => (
          <Reveal key={c.cmd} delay={(i % 3) * 60}>
            <div className="card wk-cmd">
              <code className="wk-cmd-code">{c.cmd}</code>
              <span className="wk-cmd-desc">{c.desc}</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Article grid, grouped by category */}
      <Reveal className="wk-sec-head">
        <span className="eyebrow">The Library</span>
        <h2 className="wk-sec-title">Browse the wiki</h2>
        <p className="wk-sec-lead">
          {WIKI_ARTICLES.length} articles covering every system in Imperium, from your first block
          to the final prestige.
        </p>
      </Reveal>

      {WIKI_BY_CATEGORY.map((group) =>
        group.articles.length === 0 ? null : (
          <section key={group.name}>
            <Reveal>
              <h3 className="wk-cat-label">{group.name}</h3>
            </Reveal>
            <div className="wk-cards">
              {group.articles.map((a, i) => (
                <Reveal key={a.slug} delay={(i % 3) * 70}>
                  <WikiCard article={a} />
                </Reveal>
              ))}
            </div>
          </section>
        ),
      )}

      {/* Final CTA */}
      <Reveal>
        <section className="card card-accent wk-cta">
          <div className="wk-cta-mark" aria-hidden>✦</div>
          <h2>Still lost in the forum?</h2>
          <p>
            Type <code>/next</code> in-game for a hint on what to do, or drop into our Discord where
            veterans answer questions around the clock.
          </p>
          <div className="wk-cta-actions">
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Ask on Discord
            </a>
            <Link href="/faq" className="btn btn-outline">
              Read the FAQ
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}

function WikiCard({ article }: { article: WikiArticleMeta }) {
  return (
    <Link
      href={`/wiki/${article.slug}`}
      className="card card-hover wk-card"
      style={{ ['--card-accent' as string]: article.accent } as React.CSSProperties}
    >
      <span className="wk-card-icon" aria-hidden>
        <Icon name={article.icon} size={26} />
      </span>
      <h3 className="wk-card-title">{article.title}</h3>
      <p className="wk-card-blurb">{article.blurb}</p>
      <span className="wk-card-cta">
        Read article
        <span className="wk-card-cta-arrow" aria-hidden>
          <Icon name="arrow-right" size={14} />
        </span>
      </span>
    </Link>
  );
}
