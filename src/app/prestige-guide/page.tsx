import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Prestige Guide — Beyond Imperator in ImperiumMC',
  description:
    'The complete Imperium prestige guide: 25 titles from Primus Inter Pares to Summus Deus, what carries over and what resets, milestone rewards at 1/5/10/15/20/25, the pickaxe prestige system, and tips for efficient prestiging.',
  alternates: { canonical: '/prestige-guide' },
};

/** All 25 prestige titles, ascending. Tier color intensifies toward the apex. */
const TITLES: { n: number; name: string; accent: string }[] = [
  { n: 1, name: 'Primus Inter Pares', accent: '#9aa0a6' },
  { n: 2, name: 'Tribunus Plebis', accent: '#cfcfcf' },
  { n: 3, name: 'Aedilis', accent: '#d7a878' },
  { n: 4, name: 'Praetor', accent: '#e8c563' },
  { n: 5, name: 'Proconsul', accent: '#e0a23a' },
  { n: 6, name: 'Consul', accent: '#e0533a' },
  { n: 7, name: 'Censor', accent: '#d4533a' },
  { n: 8, name: 'Dictator', accent: '#c0392b' },
  { n: 9, name: 'Pontifex Maximus', accent: '#b06bd6' },
  { n: 10, name: 'Imperator', accent: '#9b59b6' },
  { n: 11, name: 'Caesar', accent: '#7d5ba6' },
  { n: 12, name: 'Augustus', accent: '#5b8def' },
  { n: 13, name: 'Pater Patriae', accent: '#3f74c4' },
  { n: 14, name: 'Divus', accent: '#2e86c1' },
  { n: 15, name: 'Dominus Noster', accent: '#17b978' },
  { n: 16, name: 'Deus Noster', accent: '#13a366' },
  { n: 17, name: 'Semideus', accent: '#0e8c5a' },
  { n: 18, name: 'Aeternus', accent: '#1abc9c' },
  { n: 19, name: 'Invictus', accent: '#16a085' },
  { n: 20, name: 'Magnus', accent: '#f5e1a4' },
  { n: 21, name: 'Maximus', accent: '#f4d03f' },
  { n: 22, name: 'Divinus', accent: '#f1c40f' },
  { n: 23, name: 'Omnipotens', accent: '#e8c563' },
  { n: 24, name: 'Caelestis', accent: '#f5e1a4' },
  { n: 25, name: 'Summus Deus', accent: '#fff4d6' },
];

const CARRY: { label: string; carries: boolean; note: string }[] = [
  { label: 'Cosmetics (trails, hats, kill effects)', carries: true, note: 'Permanent &mdash; yours forever across every era.' },
  { label: 'Prestige titles & tags', carries: true, note: 'Earned titles remain equippable after each reset.' },
  { label: 'Achievement progress', carries: true, note: 'Lifetime stats and unlocked achievements persist.' },
  { label: 'Cosmetic unlocks & crates opened', carries: true, note: 'Nothing earned through play is ever lost.' },
  { label: 'Rank (Plebeian \u2192 Imperator)', carries: false, note: 'Resets to Rank I on each prestige &mdash; the climb begins anew.' },
  { label: 'Currency balances', carries: false, note: 'Denarius, Auctoritas, Civitas reset to starting amounts.' },
  { label: 'Enchantments & gear', carries: false, note: 'Equipment returns to base &mdash; you re-forge your arsenal.' },
];

const REWARDS: { milestone: string; reward: string; accent: string }[] = [
  { milestone: 'Prestige 1', reward: 'First prestige tag [P1] + 250 Auctoritas + aura unlock', accent: '#9aa0a6' },
  { milestone: 'Prestige 5', reward: '[P5] tag + 1,500 Auctoritas + exclusive trail', accent: '#e0533a' },
  { milestone: 'Prestige 10', reward: '[P10] tag + 5,000 Auctoritas + Golden Laurel hat', accent: '#9b59b6' },
  { milestone: 'Prestige 15', reward: '[P15] tag + 12,000 Auctoritas + mythic kill effect', accent: '#2e86c1' },
  { milestone: 'Prestige 20', reward: '[P20] tag + 25,000 Auctoritas + aura of legend', accent: '#f4d03f' },
  { milestone: 'Prestige 25', reward: 'Summus Deus title + 100,000 Auctoritas + apex crown', accent: '#fff4d6' },
];

const PICKAXE_TIERS: { tier: string; name: string; desc: string; icon: IconName }[] = [
  { tier: 'I', name: 'Stone-Forged', desc: 'Base pickaxe after prestige. +5% mining yield per tier.', icon: 'pickaxe' },
  { tier: 'V', name: 'Iron-Veined', desc: 'Unlocks Fortune-tier bonuses on common ores.', icon: 'pickaxe' },
  { tier: 'X', name: 'Golden-Forged', desc: 'Permanent efficiency glow + double gem drops.', icon: 'pickaxe' },
  { tier: 'XXV', name: 'Divine Pickaxe', desc: 'Apex pickaxe. All bonuses stack &mdash; a legend among tools.', icon: 'pickaxe' },
];

const TIPS: { title: string; desc: string }[] = [
  { title: 'Maximize the Multiplier', desc: 'Climb to Rank X before prestiging &mdash; the higher your final multiplier, the faster the next cycle.' },
  { title: 'Bank Your Auctoritas', desc: 'Spend Auctoritas on cosmetics before resetting; unspent currency does not carry over.' },
  { title: 'Stockpile Contracts', desc: 'Complete daily contracts in your final days at top rank to bank a burst of resources for the fresh climb.' },
  { title: 'Pick a Quiet Era', desc: 'Each historical era reskins the world. Prestige during a festival to enjoy the new theme with fresh rewards.' },
];

const CSS = `
.pg-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.pg-hero { text-align: center; padding-block: clamp(1rem, 3vw, 2rem) 0; }
.pg-hero-inner { max-width: 760px; margin: 0 auto; }
.pg-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.pg-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; }

/* ---- Section head ---- */
.pg-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.pg-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.pg-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- What is prestige / diagram ---- */
.pg-what { display: grid; grid-template-columns: 1.1fr 1fr; gap: 2rem; align-items: center; }
.pg-what-text p { color: var(--text-muted); line-height: 1.75; margin-bottom: 1rem; }
.pg-what-text p:last-child { margin-bottom: 0; }
.pg-diagram { padding: 2rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); }
.pg-diagram-cycle { display: flex; flex-direction: column; align-items: center; gap: .85rem; }
.pg-diagram-node { width: 100%; max-width: 280px; text-align: center; padding: .9rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-strong); background: rgba(212,175,55,.06); font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); }
.pg-diagram-node.apex { background: linear-gradient(135deg, rgba(245,225,164,.15), rgba(212,175,55,.08)); border-color: var(--imperium-gold); }
.pg-diagram-arrow { color: var(--imperium-gold-dark); font-size: 1.4rem; line-height: 1; }
.pg-diagram-caption { margin-top: .5rem; font-size: .8rem; color: var(--text-dim); text-align: center; }
@media (max-width: 760px) { .pg-what { grid-template-columns: 1fr; } }

/* ---- Titles grid ---- */
.pg-titles { display: grid; gap: .9rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr)); }
.pg-title-card { display: flex; align-items: center; gap: .85rem; padding: 1rem 1.15rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); position: relative; overflow: hidden; }
.pg-title-card::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--tt-accent); opacity: .75; }
.pg-title-card:hover { transform: translateY(-3px); border-color: var(--tt-accent); box-shadow: 0 16px 36px -20px color-mix(in srgb, var(--tt-accent) 50%, transparent); }
.pg-title-num { flex-shrink: 0; width: 34px; height: 34px; display: grid; place-items: center; border-radius: 50%; font-family: var(--font-display); font-weight: 800; font-size: .82rem; color: var(--tt-accent); background: color-mix(in srgb, var(--tt-accent) 14%, transparent); border: 1px solid color-mix(in srgb, var(--tt-accent) 35%, transparent); }
.pg-title-name { font-family: var(--font-display); font-size: .92rem; font-weight: 600; color: var(--imperium-marble); }

/* ---- Carry table ---- */
.pg-carry-list { display: flex; flex-direction: column; gap: .85rem; }
.pg-carry-row { display: grid; grid-template-columns: 28px 1fr auto; gap: 1rem; align-items: center; padding: 1rem 1.3rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); }
.pg-carry-mark { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; flex-shrink: 0; }
.pg-carry-mark.yes { background: rgba(23,185,120,.14); color: #17b978; border: 1px solid rgba(23,185,120,.4); }
.pg-carry-mark.no { background: rgba(224,83,58,.14); color: var(--imperium-blood-light); border: 1px solid rgba(224,83,58,.4); }
.pg-carry-label { font-weight: 600; color: var(--text); font-size: .95rem; }
.pg-carry-note { font-size: .82rem; color: var(--text-muted); line-height: 1.5; text-align: right; }
@media (max-width: 640px) { .pg-carry-row { grid-template-columns: 28px 1fr; } .pg-carry-note { grid-column: 1 / -1; text-align: left; } }

/* ---- Rewards ---- */
.pg-rewards { display: flex; flex-direction: column; gap: 1rem; }
.pg-reward { display: grid; grid-template-columns: auto 1fr; gap: 1.25rem; align-items: center; padding: 1.3rem 1.5rem; background: linear-gradient(135deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.pg-reward::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--rw-accent); opacity: .8; }
.pg-reward:hover { transform: translateX(4px); border-color: var(--rw-accent); box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--rw-accent) 45%, transparent); }
.pg-reward-milestone { font-family: var(--font-display); font-weight: 900; font-size: 1.5rem; color: var(--rw-accent); min-width: 120px; text-align: center; }
.pg-reward-text { color: var(--text); font-size: .95rem; line-height: 1.6; }
@media (max-width: 640px) { .pg-reward { grid-template-columns: 1fr; } .pg-reward-milestone { text-align: left; } }

/* ---- Pickaxe ---- */
.pg-pick { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
.pg-pick-card { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); display: flex; flex-direction: column; gap: .7rem; transition: var(--transition); }
.pg-pick-card:hover { border-color: var(--border-strong); transform: translateY(-4px); box-shadow: 0 18px 40px -20px rgba(212,175,55,.35); }
.pg-pick-icon { width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.pg-pick-tier { font-family: var(--font-display); font-size: .7rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--imperium-gold-light); }
.pg-pick-name { font-size: 1.15rem; font-weight: 700; color: var(--imperium-gold); }
.pg-pick-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.65; }

/* ---- Tips ---- */
.pg-tips { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }
.pg-tip { padding: 1.5rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; flex-direction: column; gap: .5rem; }
.pg-tip-title { display: flex; align-items: center; gap: .6rem; font-size: 1.02rem; font-weight: 700; color: var(--imperium-gold); }
.pg-tip-title .pg-tip-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--imperium-gold); box-shadow: 0 0 10px var(--imperium-gold); flex-shrink: 0; }
.pg-tip-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }
`;

export default function PrestigeGuidePage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="pg-page">
        {/* HERO */}
        <section className="pg-hero">
          <div className="pg-hero-inner">
            <Reveal>
              <span className="eyebrow">The Long Game</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="pg-title">
                Beyond <span className="text-gradient-gold">Imperator</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="pg-lead">
                Prestige is the eternal cycle. Reach the final rank, then reset the climb through a
                new historical era &mdash; ascending twenty-five titles from Primus Inter Pares to
                Summus Deus. Your cosmetics endure forever; only the climb begins anew.
              </p>
            </Reveal>
          </div>
        </section>

        {/* WHAT IS PRESTIGE + DIAGRAM */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Cycle Explained</span>
            <h2>What is Prestige?</h2>
          </Reveal>
          <div className="pg-what">
            <Reveal className="pg-what-text">
              <p>
                Once you stand at Rank X &mdash; Imperator &mdash; the empire offers a choice: rest on
                your laurels, or reset to climb again. Those who choose the reset earn a <strong style={{ color: 'var(--imperium-gold)' }}>Prestige</strong>,
                a permanent mark of dedication that unlocks titles, cosmetics, and a fresh start.
              </p>
              <p>
                Each prestige drops you back to Rank I in a new historical era, but your hard-won
                cosmetics, titles, and achievements travel with you. The climb is faster thanks to
                pickaxe prestige bonuses, and the rewards grow ever grander &mdash; culminating in the
                divine title of <strong style={{ color: 'var(--imperium-gold)' }}>Summus Deus</strong>.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="pg-diagram">
                <div className="pg-diagram-cycle">
                  <div className="pg-diagram-node">Mine to Rank X &mdash; Imperator</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node">Choose to Prestige</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node">Reset to Rank I in a New Era</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node apex">Keep Cosmetics + Earn a Title</div>
                </div>
                <p className="pg-diagram-caption">Repeat across 25 titles &mdash; forever.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 25 TITLES */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Honor Roll</span>
            <h2>All 25 Prestige Titles</h2>
            <p>From First Among Equals to Highest God &mdash; every title a permanent badge of how far you have climbed.</p>
          </Reveal>
          <div className="pg-titles">
            {TITLES.map((t, i) => (
              <Reveal key={t.n} delay={(i % 6) * 50} style={{ ['--tt-accent' as string]: t.accent }}>
                <div className="pg-title-card">
                  <span className="pg-title-num">{t.n}</span>
                  <span className="pg-title-name">{t.name}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CARRY TABLE */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Ledger</span>
            <h2>What Carries, What Resets</h2>
            <p>The golden rule: nothing earned through play is ever lost. Only the climb resets.</p>
          </Reveal>
          <div className="pg-carry-list">
            {CARRY.map((c, i) => (
              <Reveal key={c.label} delay={(i % 4) * 50}>
                <div className="pg-carry-row">
                  <span className={`pg-carry-mark ${c.carries ? 'yes' : 'no'}`} aria-hidden>
                    <Icon name={c.carries ? 'check' : 'arrow-left'} size={16} />
                  </span>
                  <span className="pg-carry-label">{c.label}</span>
                  <span className="pg-carry-note" dangerouslySetInnerHTML={{ __html: c.note }} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* REWARDS */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Spoils</span>
            <h2>Milestone Rewards</h2>
            <p>Six grand milestones mark the ascent &mdash; each showering you in Auctoritas and exclusive cosmetics.</p>
          </Reveal>
          <div className="pg-rewards">
            {REWARDS.map((r, i) => (
              <Reveal key={r.milestone} delay={(i % 3) * 60} style={{ ['--rw-accent' as string]: r.accent }}>
                <div className="pg-reward">
                  <span className="pg-reward-milestone">{r.milestone}</span>
                  <span className="pg-reward-text">{r.reward}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PICKAXE PRESTIGE */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Tool of the Trade</span>
            <h2>Pickaxe Prestige</h2>
            <p>Your pickaxe levels alongside you across prestiges &mdash; growing ever more powerful with each cycle, softening the fresh climb.</p>
          </Reveal>
          <div className="pg-pick">
            {PICKAXE_TIERS.map((p, i) => (
              <Reveal key={p.tier} delay={i * 70}>
                <article className="pg-pick-card">
                  <span className="pg-pick-icon" aria-hidden>
                    <Icon name={p.icon} size={24} />
                  </span>
                  <span className="pg-pick-tier">Tier {p.tier}</span>
                  <h3 className="pg-pick-name">{p.name}</h3>
                  <p className="pg-pick-desc">{p.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* TIPS */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">Wisdom of the Veterans</span>
            <h2>Tips for Efficient Prestiging</h2>
          </Reveal>
          <div className="pg-tips">
            {TIPS.map((t, i) => (
              <Reveal key={t.title} delay={i * 70}>
                <div className="pg-tip">
                  <h3 className="pg-tip-title">
                    <span className="pg-tip-dot" aria-hidden />
                    {t.title}
                  </h3>
                  <p className="pg-tip-desc">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Ready to begin the eternal climb?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/progression" className="btn btn-gold">
                See the Rank Ladder
              </Link>
              <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Join the Legion
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
