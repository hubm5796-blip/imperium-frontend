import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Why Play ImperiumMC — A Different Kind of Prison Server',
  description:
    'Why play ImperiumMC? Handcrafted (not AI-generated) content, a solo owner who answers to the community, a supporter store full of cosmetics and convenience perks, cross-platform support for Java and Bedrock, and 45-language auto-translating chat. Built for players.',
  alternates: { canonical: '/why' },
};

interface Differentiator {
  icon: IconName;
  title: string;
  tagline: string;
  desc: string;
  accent: string;
}

const DIFFERENTIATORS: Differentiator[] = [
  {
    icon: 'hammer',
    title: 'Handcrafted, Not AI-Generated',
    tagline: 'Anti-AI design',
    desc: 'Every mine, dungeon, boss fight, enchant, and quest is written and tuned by a human who plays the game. No procedural filler, no LLM-spun text, no copy-paste content. You can feel the difference in the first hour.',
    accent: '#d4af37',
  },
  {
    icon: 'users',
    title: 'One Owner. No Investors.',
    tagline: 'Solo-owner transparency',
    desc: 'ImperiumMC is built and owned by a single person — no publisher breathing down development, no shareholders demanding monetization, no staff layers between you and the decision-maker. Roadmaps, finances, and reasoning are shared openly in the community.',
    accent: '#3f74c4',
  },
  {
    icon: 'scale',
    title: 'Honest Supporter Perks',
    tagline: 'Enhance your journey',
    desc: 'The store sells cosmetics and quality-of-life perks alongside supporter tiers that bundle sell bonuses, boosters, auto-sell, and monthly Aureus. We are upfront about exactly what each tier includes — no hidden mechanics, no mystery boxes of power.',
    accent: '#17b978',
  },
  {
    icon: 'link',
    title: 'Cross-Platform from Day One',
    tagline: 'Java + Bedrock together',
    desc: 'Play from Java editions 1.8 through 26.2 or from Bedrock on console, mobile, and Windows. One shared Rome, one shared economy, one shared community — regardless of where your friends log in from.',
    accent: '#b06bd6',
  },
  {
    icon: 'message',
    title: '45-Language Auto-Translating Chat',
    tagline: 'The whole world, one chat',
    desc: 'Type in your language, read it in theirs. Real-time translation across forty-five languages dissolves the barrier between players on every continent. The empire speaks your tongue — and everyone else\'s.',
    accent: '#e0533a',
  },
];

interface ComparisonRow {
  aspect: string;
  imperium: string;
  typical: string;
}

const COMPARISON: ComparisonRow[] = [
  {
    aspect: 'Progression',
    imperium: 'Pure grind. Ten ranks and eight prestige eras — all earned, never bought.',
    typical: 'Rank packages in the store. Pay to skip the ladder.',
  },
  {
    aspect: 'Content authorship',
    imperium: 'Every mine, dungeon, and quest hand-written by a human.',
    typical: 'Procedural or AI-generated filler to pad the map.',
  },
  {
    aspect: 'Store',
    imperium: 'Cosmetics and quality-of-life perks, with transparent supporter tiers. Everything listed up front.',
    typical: 'Mystery boxes, hidden mechanics, and vague paywalls.',
  },
  {
    aspect: 'Ownership',
    imperium: 'One solo owner, open finances, community-shaped roadmap.',
    typical: 'Faceless networks chasing quarterly revenue.',
  },
  {
    aspect: 'Platform',
    imperium: 'Java 1.8–26.2 and Bedrock, all in one shared world.',
    typical: 'Java-only, or split Bedrock/Java communities.',
  },
  {
    aspect: 'Language',
    imperium: 'Real-time chat translation across 45 languages.',
    typical: 'English-only chat, fragmented by language.',
  },
];

const PROMISES: { icon: IconName; text: string }[] = [
  { icon: 'check', text: 'Every store perk is listed up front — no mystery boxes or hidden mechanics.' },
  { icon: 'check', text: 'No AI-generated quests, dialogue, or world content.' },
  { icon: 'check', text: 'No content locks behind a paywall.' },
  { icon: 'check', text: 'No publisher or investor steering the design.' },
  { icon: 'check', text: 'No split community — one world for Java and Bedrock.' },
];

export default function WhyPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={`
        .why-page { display: flex; flex-direction: column; gap: clamp(3rem, 7vw, 5.5rem); }

        /* ---- Hero / manifesto ---- */
        .why-hero { position: relative; overflow: hidden; padding: clamp(2rem, 5vw, 3.5rem); border-radius: var(--radius-xl); border: 1px solid var(--border); }
        .why-hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(212,175,55,.16), transparent 60%), radial-gradient(ellipse 50% 60% at 90% 100%, rgba(139,0,0,.12), transparent 55%); pointer-events: none; }
        .why-hero-inner { position: relative; z-index: 2; max-width: 760px; }
        .why-title { font-size: clamp(2.4rem, 7vw, 4.25rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.25rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
        .why-lead { font-size: clamp(1.05rem, 2.2vw, 1.3rem); color: var(--text); opacity: .9; line-height: 1.75; }
        .why-lead em { color: var(--imperium-gold-light); font-style: normal; font-weight: 600; }
        .why-lead-mark { font-family: var(--font-display); color: var(--imperium-gold); font-size: 3rem; line-height: 0; vertical-align: -.4em; margin-right: .25rem; }

        /* ---- Section head ---- */
        .why-block-head { max-width: 720px; margin: 0 auto 2.75rem; text-align: center; }
        .why-block-head h2 { font-size: clamp(1.75rem, 4vw, 2.6rem); font-weight: 900; margin-bottom: .85rem; }
        .why-block-head p { color: var(--text-muted); font-size: 1.05rem; line-height: 1.75; }

        /* ---- Differentiator cards ---- */
        .why-diff-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); }
        .why-diff { height: 100%; padding: 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition); }
        .why-diff::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--diff-accent), transparent); opacity: .6; transition: opacity var(--transition); }
        .why-diff:hover { transform: translateY(-6px); border-color: color-mix(in srgb, var(--diff-accent) 50%, var(--border)); box-shadow: 0 24px 56px -20px color-mix(in srgb, var(--diff-accent) 40%, transparent); }
        .why-diff:hover::before { opacity: 1; }
        .why-diff-icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: var(--radius-md); background: color-mix(in srgb, var(--diff-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--diff-accent) 30%, transparent); color: var(--diff-accent); margin-bottom: 1.1rem; }
        .why-diff-tag { display: inline-block; font-family: var(--font-display); font-size: .68rem; font-weight: 600; letter-spacing: .18em; text-transform: uppercase; color: var(--diff-accent); margin-bottom: .4rem; }
        .why-diff-title { font-size: 1.2rem; font-weight: 700; margin-bottom: .65rem; }
        .why-diff-desc { color: var(--text-muted); font-size: .92rem; line-height: 1.7; }

        /* ---- Comparison table ---- */
        .why-compare-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card); }
        .why-compare { width: 100%; border-collapse: separate; border-spacing: 0; font-family: var(--font-body); min-width: 640px; }
        .why-compare thead th { font-family: var(--font-display); text-align: left; padding: 1.1rem 1.25rem; font-size: .82rem; letter-spacing: .08em; text-transform: uppercase; border-bottom: 1px solid var(--border-strong); }
        .why-compare thead th.col-imperium { color: var(--imperium-gold); background: rgba(212,175,55,.06); }
        .why-compare thead th.col-typical { color: var(--text-dim); }
        .why-compare tbody td { padding: 1.1rem 1.25rem; border-bottom: 1px solid rgba(212,175,55,.08); vertical-align: top; font-size: .92rem; line-height: 1.6; }
        .why-compare tbody tr:last-child td { border-bottom: none; }
        .why-compare .col-aspect { font-family: var(--font-display); font-weight: 600; color: var(--imperium-gold-light); width: 22%; }
        .why-compare .cell-imperium { color: var(--text); background: rgba(212,175,55,.04); }
        .why-compare .cell-imperium .why-tick { color: var(--imperium-gold); margin-right: .5rem; flex-shrink: 0; margin-top: .15rem; }
        .why-compare .cell-typical { color: var(--text-dim); }
        .why-compare .cell-typical .why-cross { color: var(--imperium-blood-light); margin-right: .5rem; flex-shrink: 0; margin-top: .15rem; }
        .why-cell-row { display: flex; align-items: flex-start; }
        .why-compare tbody tr:hover .cell-imperium { background: rgba(212,175,55,.07); }

        /* ---- Promises ---- */
        .why-promise-card { padding: clamp(2rem, 5vw, 3rem); }
        .why-promise-head { text-align: center; margin-bottom: 1.75rem; }
        .why-promise-head h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; margin-bottom: .6rem; }
        .why-promise-head p { color: var(--text-muted); max-width: 520px; margin: 0 auto; }
        .why-promises { display: grid; gap: .85rem; max-width: 680px; margin: 0 auto; }
        .why-promise { display: flex; align-items: center; gap: .85rem; padding: .9rem 1.1rem; border-radius: var(--radius-md); border: 1px solid var(--border); background: rgba(212,175,55,.04); transition: var(--transition); }
        .why-promise:hover { border-color: var(--border-strong); transform: translateX(4px); }
        .why-promise-icon { width: 28px; height: 28px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%; background: rgba(212,175,55,.15); color: var(--imperium-gold); }
        .why-promise-text { color: var(--text); font-size: .95rem; line-height: 1.5; }

        /* ---- CTA ---- */
        .why-cta { position: relative; border-radius: var(--radius-xl); border: 1px solid var(--border-strong); overflow: hidden; padding: clamp(2.5rem, 6vw, 4rem); text-align: center; }
        .why-cta-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212,175,55,.18), transparent 60%), linear-gradient(135deg, rgba(139,0,0,.12), transparent 50%); }
        .why-cta-inner { position: relative; z-index: 2; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: .85rem; }
        .why-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
        .why-cta p { color: var(--text); opacity: .88; line-height: 1.7; }
        .why-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: .75rem; }
      `} />

      <div className="why-page">
        {/* HERO / MANIFESTO */}
        <Reveal>
          <section className="why-hero">
            <div className="why-hero-bg" aria-hidden />
            <div className="why-hero-inner">
              <Reveal>
                <span className="eyebrow">Why Play ImperiumMC</span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="why-title">
                  A prison server built for <span className="text-gradient-gold">players</span>, not wallets
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="why-lead">
                  <span className="why-lead-mark" aria-hidden>“</span>
                  Most prison servers sell the climb. ImperiumMC <em>respects your time</em> — handcrafted
                  by one owner, with an honest supporter store, cross-platform, and open to forty-five
                  languages of chat. Here is exactly what sets the empire apart.
                </p>
              </Reveal>
            </div>
          </section>
        </Reveal>

        {/* DIFFERENTIATORS */}
        <section>
          <Reveal className="why-block-head">
            <span className="eyebrow">What Makes Us Different</span>
            <h2>Five commitments, not marketing slogans</h2>
            <p>
              These are the load-bearing decisions behind the empire — the things that stay true no
              matter how the meta shifts.
            </p>
          </Reveal>
          <div className="why-diff-grid">
            {DIFFERENTIATORS.map((d, i) => (
              <Reveal key={d.title} delay={(i % 3) * 80}>
                <article className="why-diff" style={{ ['--diff-accent' as string]: d.accent } as React.CSSProperties}>
                  <div className="why-diff-icon" aria-hidden>
                    <Icon name={d.icon} size={24} />
                  </div>
                  <span className="why-diff-tag">{d.tagline}</span>
                  <h3 className="why-diff-title">{d.title}</h3>
                  <p className="why-diff-desc">{d.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section>
          <Reveal className="why-block-head">
            <span className="eyebrow">Head to Head</span>
            <h2>ImperiumMC vs. the typical prison server</h2>
            <p>
              The same six aspects, side by side. Judge for yourself where you'd rather spend your hours.
            </p>
          </Reveal>
          <Reveal>
            <div className="why-compare-wrap">
              <table className="why-compare">
                <thead>
                  <tr>
                    <th className="col-aspect">Aspect</th>
                    <th className="col-imperium">ImperiumMC</th>
                    <th className="col-typical">Typical prison server</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row) => (
                    <tr key={row.aspect}>
                      <td className="col-aspect">{row.aspect}</td>
                      <td className="cell-imperium">
                        <span className="why-cell-row">
                          <span className="why-tick" aria-hidden>✓</span>
                          <span>{row.imperium}</span>
                        </span>
                      </td>
                      <td className="cell-typical">
                        <span className="why-cell-row">
                          <span className="why-cross" aria-hidden>✕</span>
                          <span>{row.typical}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* PROMISES */}
        <section>
          <Reveal>
            <div className="card why-promise-card">
              <div className="why-promise-head">
                <span className="eyebrow">The Five Promises</span>
                <h2>What will <span className="text-gradient-gold">never</span> change</h2>
                <p>
                  A pledge to the community — written down so it can be held against us.
                </p>
              </div>
              <div className="why-promises">
                {PROMISES.map((p, i) => (
                  <Reveal key={p.text} delay={i * 60}>
                    <div className="why-promise">
                      <span className="why-promise-icon" aria-hidden>
                        <Icon name={p.icon} size={16} />
                      </span>
                      <span className="why-promise-text">{p.text}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* CTA */}
        <Reveal>
          <section className="why-cta">
            <div className="why-cta-bg" aria-hidden />
            <div className="why-cta-inner">
              <span className="eyebrow">Your Empire Awaits</span>
              <h2>Come build something that lasts</h2>
              <p>
                The beta is open and the community is shaping every system. Join the legion, see the
                difference for yourself, and help write the empire's first chapter.
              </p>
              <div className="why-cta-actions">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Join the Legion
                </a>
                <Link href="/features" className="btn btn-outline">
                  See the Features
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
