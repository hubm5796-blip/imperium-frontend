import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { CurrencyGlyph, Icon } from '@/components/ui';
import { PROGRESSION, RANK_COUNT, CURRENCIES, type CurrencyKey } from '@/lib/gamedata';

export const metadata: Metadata = {
  title: 'Progression — From Prisoner to God',
  description:
    'The complete ImperiumMC progression ladder: seven societal tiers from Prisoner to God, twenty-five prestiges of the Cursus Honorum, and four currencies. Every step earned — never bought.',
  alternates: { canonical: '/progression' },
};

interface TierStage {
  name: string;
  latin: string;
  rankRange: string;
  unlocks: string;
  difficulty: number; // 1..5
  color: string;
}

const STAGES: TierStage[] = [
  {
    name: 'Prisoner',
    latin: 'Captivus',
    rankRange: 'Rank I–II',
    unlocks: 'Basic mining, the starter mines, and your first Denarius.',
    difficulty: 1,
    color: '#9aa0a6',
  },
  {
    name: 'Citizen',
    latin: 'Civis',
    rankRange: 'Rank III–IV',
    unlocks: 'The marketplace, professions, and cosmetic shops.',
    difficulty: 2,
    color: '#d7a878',
  },
  {
    name: 'Soldier',
    latin: 'Miles',
    rankRange: 'Rank V–VI',
    unlocks: 'PvP arenas, faction enlistment, and the first dungeons.',
    difficulty: 2,
    color: '#e0533a',
  },
  {
    name: 'Senator',
    latin: 'Senator',
    rankRange: 'Rank VII–VIII',
    unlocks: 'Faction leadership, high-tier enchants, and CTF battles.',
    difficulty: 3,
    color: '#3f74c4',
  },
  {
    name: 'Consul',
    latin: 'Consul',
    rankRange: 'Rank IX',
    unlocks: 'Endgame dungeons, bosses, and the trade exchange.',
    difficulty: 4,
    color: '#b06bd6',
  },
  {
    name: 'Emperor',
    latin: 'Imperator',
    rankRange: 'Rank X',
    unlocks: 'Prestige unlocks, mythic cosmetics, and the full arsenal.',
    difficulty: 5,
    color: '#f5e1a4',
  },
  {
    name: 'God',
    latin: 'Deus',
    rankRange: 'Prestige XXV+',
    unlocks: 'The Cursus Honorum complete. Transcendent titles and rarest rewards.',
    difficulty: 5,
    color: '#ff4d4d',
  },
];

// Cursus Honorum — the 25 prestige titles, in Roman offices-of-state order.
const CURSUS_HONORUM: string[] = [
  'Quaestor', 'Aedilis', 'Tribunus', 'Praetor', 'Proconsul',
  'Censor', 'Consul', 'Dictator', 'Pontifex', 'Augur',
  'Triumvir', 'Imperator', 'Caesar', 'Augustus', 'Pater Patriae',
  'Divus', 'Magnus', 'Maximus', 'Victor', 'Triumphator',
  'Aeternus', 'Invictus', 'Olympian', 'Caelestis', 'Deus',
];

export default function ProgressionPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={`
        .pg-page { display: flex; flex-direction: column; gap: clamp(3rem, 7vw, 5.5rem); }

        /* ---- Hero ---- */
        .pg-hero { text-align: center; max-width: 820px; margin: 0 auto; padding-top: clamp(1rem, 3vw, 2rem); }
        .pg-title { font-size: clamp(2.4rem, 7vw, 4.25rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.25rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
        .pg-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; max-width: 640px; margin: 0 auto; }

        /* ---- Difficulty key ---- */
        .pg-key { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem 1.5rem; padding: 1.25rem 1.5rem; }
        .pg-key-item { display: inline-flex; align-items: center; gap: .55rem; font-size: .82rem; color: var(--text-muted); }
        .pg-key-dots { display: inline-flex; gap: 3px; }
        .pg-key-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--border-strong); }

        /* ---- Timeline ---- */
        .pg-timeline { position: relative; display: flex; flex-direction: column; gap: 1.25rem; padding-left: 0; }
        .pg-stage { position: relative; display: grid; grid-template-columns: 56px 1fr; gap: 1.25rem; align-items: stretch; }
        /* vertical connector rail */
        .pg-rail { position: absolute; left: 27px; top: 0; bottom: 0; width: 2px; background: linear-gradient(180deg, var(--border-strong), var(--border) 40%, transparent); }
        .pg-node { position: relative; z-index: 2; display: grid; place-items: center; }
        .pg-node-mark { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; border: 2px solid var(--stage-color); background: var(--imperium-black); box-shadow: 0 0 0 4px rgba(0,0,0,.4), 0 0 24px -4px color-mix(in srgb, var(--stage-color) 60%, transparent); font-family: var(--font-display); font-weight: 800; color: var(--stage-color); font-size: 1.4rem; }
        .pg-card { padding: 1.5rem 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-left: 3px solid var(--stage-color); border-radius: var(--radius-lg); backdrop-filter: blur(14px); transition: var(--transition); }
        .pg-card:hover { border-color: color-mix(in srgb, var(--stage-color) 45%, var(--border)); border-left-color: var(--stage-color); transform: translateX(4px); box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--stage-color) 40%, transparent); }
        .pg-card-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: .5rem; }
        .pg-name-wrap { display: flex; align-items: baseline; gap: .75rem; flex-wrap: wrap; }
        .pg-name { font-size: 1.4rem; font-weight: 800; color: var(--stage-color); }
        .pg-latin { font-family: var(--font-display); font-size: .85rem; color: var(--text-dim); letter-spacing: .12em; text-transform: uppercase; }
        .pg-range { font-family: var(--font-mono); font-size: .78rem; color: var(--imperium-gold-light); padding: .25rem .7rem; border-radius: 999px; border: 1px solid var(--border); background: rgba(212,175,55,.06); }
        .pg-unlocks { color: var(--text); font-size: .95rem; line-height: 1.7; margin-bottom: .85rem; }
        .pg-unlocks strong { color: var(--text-muted); font-weight: 500; }
        .pg-diff { display: flex; align-items: center; gap: .65rem; }
        .pg-diff-lbl { font-size: .72rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-dim); }
        .pg-diff-bar { display: inline-flex; gap: 4px; }
        .pg-diff-seg { width: 26px; height: 7px; border-radius: 3px; background: rgba(255,255,255,.06); }
        .pg-diff-seg.on { background: var(--stage-color); box-shadow: 0 0 8px -2px var(--stage-color); }

        /* ---- Rank table ---- */
        .pg-block-head { max-width: 680px; margin: 0 auto 2.5rem; text-align: center; }
        .pg-block-head h2 { font-size: clamp(1.75rem, 4vw, 2.5rem); font-weight: 900; margin-bottom: .85rem; }
        .pg-block-head p { color: var(--text-muted); font-size: 1.05rem; line-height: 1.75; }

        .pg-roman { font-family: var(--font-display); font-weight: 800; font-size: 1.1rem; display: inline-flex; align-items: center; gap: .6rem; }
        .pg-rank-badge { display: inline-flex; align-items: center; gap: .45rem; padding: .28rem .8rem; border-radius: 999px; border: 1px solid; font-family: var(--font-body); font-size: .76rem; font-weight: 700; letter-spacing: .03em; text-transform: uppercase; white-space: nowrap; line-height: 1.4; }
        .pg-rank-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .pg-rank-cost { color: var(--text-muted); font-size: .85rem; font-family: var(--font-mono); }
        .pg-rank-mult { font-family: var(--font-mono); color: var(--imperium-gold-light); }

        /* ---- Prestige / Cursus Honorum ---- */
        .pg-prestige-intro { display: grid; gap: 2rem; grid-template-columns: 1fr; align-items: center; }
        @media (min-width: 880px) { .pg-prestige-intro { grid-template-columns: 1.1fr .9fr; } }
        .pg-prestige-copy h2 { font-size: clamp(1.75rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: 1rem; }
        .pg-prestige-copy p { color: var(--text-muted); line-height: 1.75; margin-bottom: 1rem; }
        .pg-prestige-copy p:last-child { margin-bottom: 0; }
        .pg-prestige-ring { display: grid; place-items: center; }
        .pg-prestige-medal { width: 100%; max-width: 280px; aspect-ratio: 1; border-radius: 50%; display: grid; place-items: center; text-align: center; position: relative; background: radial-gradient(circle at 50% 35%, rgba(212,175,55,.18), rgba(10,10,10,.6) 70%); border: 1px solid var(--border-strong); box-shadow: 0 0 60px -20px rgba(212,175,55,.5), inset 0 0 40px -10px rgba(212,175,55,.15); }
        .pg-prestige-medal::before { content: ''; position: absolute; inset: 12px; border-radius: 50%; border: 1px dashed rgba(212,175,55,.25); }
        .pg-prestige-num { font-family: var(--font-display); font-size: clamp(3rem, 8vw, 4.5rem); font-weight: 900; background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1; }
        .pg-prestige-cap { font-size: .8rem; text-transform: uppercase; letter-spacing: .15em; color: var(--text-muted); margin-top: .5rem; }

        .pg-titles-grid { display: grid; gap: .65rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); }
        .pg-title-chip { display: flex; align-items: center; gap: .6rem; padding: .6rem .85rem; border-radius: var(--radius-md); border: 1px solid var(--border); background: var(--bg-card); transition: var(--transition); }
        .pg-title-chip:hover { border-color: var(--border-strong); transform: translateY(-2px); box-shadow: 0 10px 24px -14px rgba(212,175,55,.4); }
        .pg-title-num { font-family: var(--font-mono); font-size: .72rem; color: var(--text-dim); min-width: 24px; }
        .pg-title-name { font-family: var(--font-display); font-size: .92rem; font-weight: 600; color: var(--imperium-gold-light); }

        /* ---- Currencies ---- */
        .pg-cur-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
        .pg-cur-card { padding: 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
        .pg-cur-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--cur-accent), transparent); opacity: .7; }
        .pg-cur-card:hover { transform: translateY(-4px); border-color: color-mix(in srgb, var(--cur-accent) 45%, var(--border)); box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--cur-accent) 40%, transparent); }
        .pg-cur-glyph { width: 52px; height: 52px; display: grid; place-items: center; border-radius: var(--radius-md); background: color-mix(in srgb, var(--cur-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--cur-accent) 30%, transparent); color: var(--cur-accent); margin-bottom: 1rem; }
        .pg-cur-name { font-size: 1.25rem; font-weight: 700; color: var(--cur-accent); margin-bottom: .35rem; }
        .pg-cur-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

        /* ---- Note + CTA ---- */
        .pg-note { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 1.25rem; padding: 2.25rem; }
        .pg-note p { color: var(--text-muted); max-width: 560px; }
        .pg-note-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
      `} />

      <div className="pg-page">
        {/* HERO */}
        <section className="pg-hero">
          <Reveal>
            <span className="eyebrow">Progression</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="pg-title">
              From <span className="text-gradient-gold">Prisoner to God</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="pg-lead">
              Seven societal tiers span the rise of a citizen of Rome, climbing ten ranks before
              twenty-five prestiges of the Cursus Honorum. Every rung is earned through grind alone —
              money never advances your standing.
            </p>
          </Reveal>
        </section>

        {/* DIFFICULTY KEY */}
        <Reveal>
          <div className="card pg-key">
            <span className="pg-key-item">
              <span className="pg-key-dots"><span className="pg-key-dot" /><span className="pg-key-dot" style={{ background: 'var(--border-strong)' }} /></span>
              Gentle
            </span>
            <span className="pg-key-item">
              <span className="pg-key-dots"><span className="pg-key-dot" style={{ background: 'var(--imperium-gold)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-gold)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-gold)' }} /></span>
              Demanding
            </span>
            <span className="pg-key-item">
              <span className="pg-key-dots"><span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} /><span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} /></span>
              Mythic
            </span>
            <span className="pg-key-item" style={{ marginLeft: 'auto' }}>
              <Icon name="arrow-right" /> Scroll to follow the ascent
            </span>
          </div>
        </Reveal>

        {/* TIMELINE */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">The Ascent</span>
            <h2>Seven tiers of Roman society</h2>
            <p>
              Each tier is a societal rank in the empire, mapped onto the ten-rank mining ladder.
              Progress and watch Rome open its doors — its markets, its legions, and finally its
              pantheon.
            </p>
          </Reveal>
          <div className="pg-timeline">
            <div className="pg-rail" aria-hidden />
            {STAGES.map((stage, i) => (
              <Reveal
                key={stage.name}
                delay={i * 60}
                className="pg-stage"
                style={{ ['--stage-color' as string]: stage.color } as React.CSSProperties}
              >
                <div className="pg-node">
                  <span className="pg-node-mark">{String(i + 1)}</span>
                </div>
                <article className="pg-card">
                  <div className="pg-card-top">
                    <div className="pg-name-wrap">
                      <span className="pg-name">{stage.name}</span>
                      <span className="pg-latin">{stage.latin}</span>
                    </div>
                    <span className="pg-range">{stage.rankRange}</span>
                  </div>
                  <p className="pg-unlocks"><strong>Unlocks: </strong>{stage.unlocks}</p>
                  <div className="pg-diff">
                    <span className="pg-diff-lbl">Difficulty</span>
                    <span className="pg-diff-bar" aria-label={`Difficulty ${stage.difficulty} of 5`}>
                      {Array.from({ length: 5 }, (_, d) => (
                        <span key={d} className={`pg-diff-seg ${d < stage.difficulty ? 'on' : ''}`} />
                      ))}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* RANK TABLE */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">The Ladder</span>
            <h2>Ten ranks, ten multipliers</h2>
            <p>
              The numerical backbone of progression — each rank raises your global currency
              multiplier and gates the next tier of content. Here is the full ladder in Denarius.
            </p>
          </Reveal>
          <Reveal>
            <div className="table-wrap">
              <table className="table-roman">
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Unlock Cost</th>
                    <th style={{ textAlign: 'right' }}>Multiplier</th>
                  </tr>
                </thead>
                <tbody>
                  {PROGRESSION.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <span className="pg-roman">
                          <span style={{ color: r.color }}>{r.roman}</span>
                          <span className="pg-rank-badge" style={{ borderColor: r.color, color: r.color }}>
                            <span className="pg-rank-dot" style={{ background: r.color }} />
                            Rank {r.roman}
                          </span>
                        </span>
                      </td>
                      <td className="pg-rank-cost">
                        {r.cost > 0 ? `${r.cost.toLocaleString('en-US')} Denarius` : 'Starting rank'}
                      </td>
                      <td style={{ textAlign: 'right' }} className="pg-rank-mult">
                        ×{r.multiplier.toFixed(1)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        {/* PRESTIGE / CURSUS HONORUM */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">Prestige · Cursus Honorum</span>
            <h2>Twenty-five offices of state</h2>
            <p>
              Reach Emperor, then reset to climb again — twenty-five times. Each prestige bestows a
              title from the Roman sequence of public offices, and your cosmetics carry forward
              forever as a permanent record of every empire you built.
            </p>
          </Reveal>

          <div className="pg-prestige-intro">
            <Reveal className="pg-prestige-copy">
              <h2>The long road to <span className="text-gradient-gold">Deus</span></h2>
              <p>
                The <em>Cursus Honorum</em> — the Roman "course of offices" — is the prestige ladder.
                Each of the twenty-five prestiges is a title a real Roman citizen might have held,
                ascending from Quaestor to Consul and finally to the divine.
              </p>
              <p>
                Prestige raises the stakes: tougher mines, sharper enemies, and richer rewards. Your
                earned cosmetics, pets, and titles persist across every cycle — a trophy case that
                grows with every empire you build and abandon.
              </p>
            </Reveal>
            <Reveal delay={120} className="pg-prestige-ring">
              <div className="pg-prestige-medal">
                <div>
                  <div className="pg-prestige-num">XXV</div>
                  <div className="pg-prestige-cap">Prestiges to transcendence</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="pg-titles-grid" style={{ marginTop: '2.5rem' }}>
            {CURSUS_HONORUM.map((title, i) => (
              <Reveal key={title} delay={(i % 8) * 40}>
                <div className="pg-title-chip">
                  <span className="pg-title-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="pg-title-name">{title}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CURRENCIES */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">The Economy</span>
            <h2>Four currencies, four roles</h2>
            <p>
              Each Imperial currency has a distinct purpose — no bloat, just depth. Learn which to
              earn, which to hoard, and which to spend.
            </p>
          </Reveal>
          <div className="pg-cur-grid">
            {CURRENCIES.map((c, i) => (
              <Reveal key={c.key} delay={(i % 4) * 70}>
                <article className="pg-cur-card" style={{ ['--cur-accent' as string]: c.accent } as React.CSSProperties}>
                  <div className="pg-cur-glyph" aria-hidden>
                    <CurrencyGlyph currency={c.key as CurrencyKey} size={26} />
                  </div>
                  <h3 className="pg-cur-name">{c.name}</h3>
                  <p className="pg-cur-desc">{c.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* NOTE + CTA */}
        <Reveal>
          <section className="card pg-note">
            <p>
              <strong>Note:</strong> Estimated grind times are approximate and will be tuned with
              player feedback during launch. Nothing in the store affects rank progression speed.
            </p>
            <div className="pg-note-cta">
              <Link href="/features" className="btn btn-outline">
                Explore the features
              </Link>
              <a
                href="https://discord.gg/9qdP3Uqx3q"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Join the Beta
              </a>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
