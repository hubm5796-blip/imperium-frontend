import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { CurrencyGlyph, Icon } from '@/components/ui';
import {
  PROGRESSION,
  RANK_COUNT,
  ERAS,
  PRESTIGE_MAX,
  CURRENCIES,
  type CurrencyKey,
} from '@/lib/gamedata';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Progression — The Rank Ladder & Eight Eras',
  description:
    'The ImperiumMC progression ladder: ten ranks at launch (I–X), expanding to one hundred over time, then eight prestige eras spanning Roman history — all earned through grind alone, never bought.',
  alternates: { canonical: '/progression' },
};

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

        /* ---- Prestige / Historical Eras ---- */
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

        .pg-eras-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); }
        .pg-era-card { display: flex; flex-direction: column; gap: .4rem; padding: 1.2rem 1.35rem; border-radius: var(--radius-md); border: 1px solid var(--border); border-top: 3px solid var(--era-color); background: var(--bg-card); transition: var(--transition); }
        .pg-era-card:hover { border-color: color-mix(in srgb, var(--era-color) 45%, var(--border)); transform: translateY(-3px); box-shadow: 0 14px 32px -18px color-mix(in srgb, var(--era-color) 50%, transparent); }
        .pg-era-head { display: flex; align-items: baseline; justify-content: space-between; gap: .75rem; }
        .pg-era-id { font-family: var(--font-display); font-size: .82rem; font-weight: 700; color: var(--era-color); }
        .pg-era-year { font-family: var(--font-mono); font-size: .72rem; color: var(--imperium-gold-light); }
        .pg-era-name { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; color: var(--text); }
        .pg-era-desc { color: var(--text-muted); font-size: .82rem; line-height: 1.55; }
        .pg-roadmap-note { text-align: center; color: var(--text-muted); font-size: .92rem; max-width: 640px; margin: 2rem auto 0; display: flex; align-items: center; justify-content: center; gap: .5rem; }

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
              The <span className="text-gradient-gold">Rank Ladder</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="pg-lead">
              Climb ten ranks at launch (Rank I–Rank X), with one hundred planned for the future.
              Beyond Rank X lie the eight prestige eras — a march through Roman history from the
              Early Republic to the Byzantine Ascendancy. Every rung is earned through grind alone;
              money never advances your standing.
            </p>
          </Reveal>
        </section>

        {/* ROADMAP KEY */}
        <Reveal>
          <div className="card pg-key">
            <span className="pg-key-item">
              <span className="pg-key-dots">
                <span className="pg-key-dot" style={{ background: 'var(--imperium-gold)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-gold)' }} />
              </span>
              10 ranks live at launch (I–X)
            </span>
            <span className="pg-key-item">
              <span className="pg-key-dots">
                <span className="pg-key-dot" style={{ background: 'var(--imperium-gold-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-gold-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-gold-light)' }} />
              </span>
              Expanding to 100 over time
            </span>
            <span className="pg-key-item">
              <span className="pg-key-dots">
                <span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} />
                <span className="pg-key-dot" style={{ background: 'var(--imperium-blood-light)' }} />
              </span>
              8 prestige eras of Roman history
            </span>
            <span className="pg-key-item" style={{ marginLeft: 'auto' }}>
              <Icon name="arrow-right" /> Scroll to follow the ascent
            </span>
          </div>
        </Reveal>

        {/* PROGRESSION OVERVIEW */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">The Climb</span>
            <h2>The rank ladder</h2>
            <p>
              At launch, the ladder runs from Rank I to Rank X. Each rank costs Denarius and raises
              your global sell multiplier — the higher you climb, the faster you earn. Ranks XI–C
              will be added gradually in future updates as the world expands.
            </p>
          </Reveal>
          <div className="pg-timeline">
            <div className="pg-rail" aria-hidden />
            {PROGRESSION.map((r, i) => (
              <Reveal
                key={r.id}
                delay={i * 50}
                className="pg-stage"
                style={{ ['--stage-color' as string]: r.color } as React.CSSProperties}
              >
                <div className="pg-node">
                  <span className="pg-node-mark">{r.roman}</span>
                </div>
                <article className="pg-card">
                  <div className="pg-card-top">
                    <div className="pg-name-wrap">
                      <span className="pg-name">Rank {r.roman}</span>
                    </div>
                    <span className="pg-range">
                      {i === PROGRESSION.length - 1 ? 'Launch cap' : `Step ${i + 1} of ${RANK_COUNT}`}
                    </span>
                  </div>
                  <p className="pg-unlocks">
                    <strong>Unlock: </strong>
                    {r.cost > 0
                      ? `${r.cost.toLocaleString('en-US')} Denarius`
                      : 'Starting rank — free for every player.'}
                  </p>
                  <div className="pg-diff">
                    <span className="pg-diff-lbl">Sell multiplier</span>
                    <span className="pg-diff-bar" aria-label={`Sell multiplier ${r.multiplier.toFixed(1)}`}>
                      {Array.from({ length: 5 }, (_, d) => (
                        <span key={d} className={`pg-diff-seg ${d < Math.min(5, Math.round((i / Math.max(1, PROGRESSION.length - 1)) * 5) + 1) ? 'on' : ''}`} />
                      ))}
                    </span>
                    <span className="pg-range" style={{ marginLeft: '.4rem' }}>×{r.multiplier.toFixed(1)}</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="pg-roadmap-note">
              <Icon name="arrow-right" /> Ranks I–X are live today. Ranks XI–C are planned for future
              updates — the ladder keeps growing.
            </p>
          </Reveal>
        </section>

        {/* RANK TABLE */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">The Ladder</span>
            <h2>Ten ranks, ten multipliers</h2>
            <p>
              The numerical backbone of progression — every launch rank (I–X), its unlock cost in
              Denarius, and the sell multiplier it grants. This is the full ladder available today.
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

        {/* PRESTIGE / HISTORICAL ERAS */}
        <section>
          <Reveal className="pg-block-head">
            <span className="eyebrow">Prestige · Historical Eras</span>
            <h2>Eight prestige eras</h2>
            <p>
              Reach Rank X, then reset to climb again — up to {PRESTIGE_MAX} times. Each prestige
              advances the world into a new historical era of Rome, and your earned cosmetics,
              pets, and era badges persist across every cycle as a permanent record of every empire
              you built.
            </p>
          </Reveal>

          <div className="pg-prestige-intro">
            <Reveal className="pg-prestige-copy">
              <h2>The road beyond <span className="text-gradient-gold">Rank X</span></h2>
              <p>
                The prestige ladder is a march through Roman history. Each of the {PRESTIGE_MAX}{' '}
                prestiges drops you into a new era — beginning with{' '}
                <em>{ERAS[0].name}</em> ({ERAS[0].year}) and culminating in{' '}
                <em>{ERAS[ERAS.length - 1].name}</em> ({ERAS[ERAS.length - 1].year}).
              </p>
              <p>
                Prestige raises the stakes: richer mines, sharper enemies, and grander rewards.
                Your earned cosmetics, pets, and era badges persist across every cycle — a trophy
                case that grows with every empire you build and abandon.
              </p>
            </Reveal>
            <Reveal delay={120} className="pg-prestige-ring">
              <div className="pg-prestige-medal">
                <div>
                  <div className="pg-prestige-num">{PRESTIGE_MAX}</div>
                  <div className="pg-prestige-cap">Eras to the summit</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="pg-eras-grid" style={{ marginTop: '2.5rem' }}>
            {ERAS.map((era, i) => (
              <Reveal key={era.id} delay={(i % 8) * 40} style={{ ['--era-color' as string]: era.color } as React.CSSProperties}>
                <article className="pg-era-card">
                  <div className="pg-era-head">
                    <span className="pg-era-id">Era {era.id}</span>
                    <span className="pg-era-year">{era.year}</span>
                  </div>
                  <span className="pg-era-name">{era.name}</span>
                  <p className="pg-era-desc">{era.description}</p>
                </article>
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
              <strong>Note:</strong> Ranks XI–C and further prestige era rewards are planned for
              future updates. Nothing in the store affects rank or prestige progression speed — every
              rank on this page is earned through grind alone.
            </p>
            <div className="pg-note-cta">
              <Link href="/features" className="btn btn-outline">
                Explore the features
              </Link>
              <a
                href={DISCORD_URL}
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
