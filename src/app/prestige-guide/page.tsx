import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { ERAS, PRESTIGE_MAX } from '@/lib/gamedata';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Prestige Guide — Eight Eras of Rome in ImperiumMC',
  description:
    'The complete Imperium prestige guide: 8 historical eras from the Early Republic to the Byzantine Ascendancy, what carries over and what resets, and the rewards each era brings — richer mines, better multipliers, and new visual themes.',
  alternates: { canonical: '/prestige-guide' },
};

const CARRY: { label: string; carries: boolean; note: string }[] = [
  { label: 'Cosmetics (trails, hats, kill effects)', carries: true, note: 'Permanent &mdash; yours forever across every era.' },
  { label: 'Prestige era badges & tags', carries: true, note: 'Eras you have lived through remain equippable after each reset.' },
  { label: 'Achievement progress', carries: true, note: 'Lifetime stats and unlocked achievements persist.' },
  { label: 'Cosmetic unlocks & crates opened', carries: true, note: 'Nothing earned through play is ever lost.' },
  { label: 'Rank (I \u2192 X)', carries: false, note: 'Resets to Rank I on each prestige &mdash; the climb begins anew.' },
  { label: 'Currency balances', carries: false, note: 'Denarius, Auctoritas, Civitas reset to starting amounts.' },
  { label: 'Enchantments & gear', carries: false, note: 'Equipment returns to base &mdash; you re-forge your arsenal.' },
];

/**
 * Per-era rewards — each new historical period you prestige into brings a
 * richer, more dramatic version of the empire. No fabricated cosmetics.
 */
const ERA_REWARDS: { reward: string; desc: string }[] = [
  { reward: 'Richer Mines', desc: 'Each era reskins the mines with denser ore, tougher blocks, and fatter payouts to match the new age.' },
  { reward: 'Better Multipliers', desc: 'Prestige raises the stakes &mdash; sharper sell multipliers reward players who dare to reset the climb.' },
  { reward: 'New Visual Themes', desc: 'The world takes on the color of the era, from Republic silver to Imperial blood and Byzantine gold.' },
  { reward: 'Permanent Cosmetics', desc: 'Every era you cross adds a permanent badge and unlocks era-themed flair you keep forever.' },
];

const TIPS: { title: string; desc: string }[] = [
  { title: 'Maximize the Multiplier', desc: 'Climb to Rank X before prestiging &mdash; the higher your final multiplier, the faster the next era unfolds.' },
  { title: 'Spend Before You Reset', desc: 'Currency balances reset to starting amounts on prestige. Buy cosmetics and crate keys before you reset so nothing goes to waste.' },
  { title: 'Stockpile Contracts', desc: 'Complete contracts in your final days at top rank to bank a burst of resources for the fresh climb.' },
  { title: 'Prestige During a Festival', desc: 'Roman festivals (Saturnalia, Lupercalia, and more) grant temporary boosts. Timing a prestige to overlap a bonus makes the fresh climb smoother.' },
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

/* ---- Era timeline ---- */
.pg-eras { position: relative; display: flex; flex-direction: column; gap: 1.25rem; }
.pg-era { position: relative; display: grid; grid-template-columns: 64px 1fr; gap: 1.25rem; align-items: stretch; }
.pg-era-node { display: grid; place-items: center; }
.pg-era-mark { width: 64px; height: 64px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--era-color); background: var(--imperium-black); box-shadow: 0 0 0 4px rgba(0,0,0,.4), 0 0 24px -4px color-mix(in srgb, var(--era-color) 60%, transparent); font-family: var(--font-display); font-weight: 800; color: var(--era-color); font-size: 1.5rem; }
.pg-era-card { padding: 1.5rem 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-left: 3px solid var(--era-color); border-radius: var(--radius-lg); backdrop-filter: blur(14px); transition: var(--transition); }
.pg-era-card:hover { border-color: color-mix(in srgb, var(--era-color) 45%, var(--border)); border-left-color: var(--era-color); transform: translateX(4px); box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--era-color) 40%, transparent); }
.pg-era-top { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: .5rem; }
.pg-era-name { font-family: var(--font-display); font-size: 1.4rem; font-weight: 800; color: var(--era-color); }
.pg-era-year { font-family: var(--font-mono); font-size: .82rem; color: var(--imperium-gold-light); padding: .25rem .7rem; border-radius: 999px; border: 1px solid var(--border); background: rgba(212,175,55,.06); }
.pg-era-desc { color: var(--text-muted); font-size: .95rem; line-height: 1.7; }
@media (max-width: 640px) { .pg-era { grid-template-columns: 48px 1fr; gap: .9rem; } .pg-era-mark { width: 48px; height: 48px; font-size: 1.1rem; } }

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
.pg-rewards { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
.pg-reward { padding: 1.5rem; background: linear-gradient(135deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.pg-reward::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--imperium-gold); opacity: .8; }
.pg-reward:hover { transform: translateY(-4px); border-color: var(--border-strong); box-shadow: 0 18px 40px -20px rgba(212,175,55,.35); }
.pg-reward-title { font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; color: var(--imperium-gold); margin-bottom: .5rem; }
.pg-reward-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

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
                Eight <span className="text-gradient-gold">Eras of Rome</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="pg-lead">
                Prestige is the eternal cycle. Reach the final rank, then reset the climb through
                eight historical eras &mdash; from the founding of the Republic to the Byzantine
                Ascendancy. Your cosmetics endure forever; only the climb begins anew.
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
                Once you stand at Rank X, the empire offers a choice: rest on your laurels, or reset
                to climb again. Those who choose the reset earn a <strong style={{ color: 'var(--imperium-gold)' }}>Prestige</strong>,
                advancing the world into a new historical era and unlocking a fresh start.
              </p>
              <p>
                Each prestige drops you back to Rank I, but your hard-won cosmetics, era badges, and
                achievements travel with you. The rewards grow ever grander &mdash; culminating in the
                <strong style={{ color: 'var(--imperium-gold)' }}> Byzantine Ascendancy</strong>, the
                final era of the Roman legacy.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="pg-diagram">
                <div className="pg-diagram-cycle">
                  <div className="pg-diagram-node">Climb to Rank X</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node">Choose to Prestige</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node">Reset to Rank I</div>
                  <span className="pg-diagram-arrow" aria-hidden>&#8595;</span>
                  <div className="pg-diagram-node apex">Enter a New Era + Keep Cosmetics</div>
                </div>
                <p className="pg-diagram-caption">Repeat across {PRESTIGE_MAX} eras &mdash; forever.</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ERA TIMELINE */}
        <section>
          <Reveal className="pg-head">
            <span className="eyebrow">The Chronology</span>
            <h2>All {PRESTIGE_MAX} Prestige Eras</h2>
            <p>From the overthrow of kings to the rise of Constantinople &mdash; each era a new age of Rome to master.</p>
          </Reveal>
          <div className="pg-eras">
            {ERAS.map((era, i) => (
              <Reveal
                key={era.id}
                delay={(i % 4) * 60}
                className="pg-era"
                style={{ ['--era-color' as string]: era.color } as React.CSSProperties}
              >
                <div className="pg-era-node">
                  <span className="pg-era-mark">{era.id}</span>
                </div>
                <article className="pg-era-card">
                  <div className="pg-era-top">
                    <span className="pg-era-name">{era.name}</span>
                    <span className="pg-era-year">{era.year}</span>
                  </div>
                  <p className="pg-era-desc">{era.description}</p>
                </article>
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
            <h2>What Each Era Brings</h2>
            <p>Every prestige drops you into a richer, more dramatic version of the empire &mdash; here is what changes with each era.</p>
          </Reveal>
          <div className="pg-rewards">
            {ERA_REWARDS.map((r, i) => (
              <Reveal key={r.reward} delay={(i % 4) * 60}>
                <article className="pg-reward">
                  <h3 className="pg-reward-title">{r.reward}</h3>
                  <p className="pg-reward-desc">{r.desc}</p>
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
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Join the Legion
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
