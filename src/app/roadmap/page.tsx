import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Development Roadmap — The Road to Launch | ImperiumMC',
  description:
    'A transparent look at the ImperiumMC development roadmap: ten completed phases, the closed beta, post-launch plans, a seasonal content calendar, and how player feedback shapes every update as we forge toward the 2026 launch.',
  alternates: { canonical: '/roadmap' },
};

/** Ten development phases, 0-9, all complete (checkmarks). */
const COMPLETED: { n: string; title: string; desc: string }[] = [
  { n: '0', title: 'Conception & Vision', desc: 'The founding philosophy: grind-first, Rome-themed, with supporter perks that enhance the journey. The dream takes shape.' },
  { n: '1', title: 'Core Design', desc: 'The ten-rank ladder, the four-currency model, and the prestige cycle are defined.' },
  { n: '2', title: 'Visual Identity', desc: 'The Roman design system &mdash; Cinzel, imperial gold, marble, and blood red &mdash; is forged.' },
  { n: '3', title: 'Economy Build', desc: 'Denarius, Auctoritas, Civitas, and Aureus are wired into a living player-run marketplace.' },
  { n: '4', title: 'Mining & Enchanting', desc: '100 handcrafted mines and 126 Roman-themed enchantments are implemented and tuned.' },
  { n: '5', title: 'Combat & Arena', desc: 'ELO-ranked PvP, capture the flag, endless waves, and 12 dungeons with 8 bosses come online.' },
  { n: '6', title: 'Story & Factions', desc: 'The fifty-chapter branching epic, four factions, and fifty named NPCs are written in.' },
  { n: '7', title: 'Cosmetics & Crates', desc: 'Trails, hats, kill effects, 22 pets, and 7 crate tiers are built as permanent rewards.' },
  { n: '8', title: 'Prestige System', desc: 'Eight historical eras, the pickaxe prestige ladder, and carry-over logic are finalized.' },
  { n: '9', title: 'This Website', desc: 'The imperial web presence &mdash; this site &mdash; is built to gather the legion before launch.' },
];

const CURRENT: { status: string; title: string; desc: string; state: 'active' | 'next' | 'later' }[] = [
  { status: 'Now', title: 'Closed Beta', desc: 'Invite-only testing of progression, the marketplace, and skill-based PvP. Join Discord for a chance at access.', state: 'active' },
  { status: 'Next', title: 'Open Beta & Polish', desc: 'Broader testing, balancing passes, cosmetics rollout, and the branching faction story.', state: 'next' },
  { status: '2026', title: 'Launch', desc: 'The full Rome-themed OP prison experience goes live &mdash; free to play, with supporter tiers and perks.', state: 'later' },
];

const FUTURE: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'scroll', title: 'New Story Arcs', desc: 'Additional chapters expanding the branching epic beyond the launch fifty &mdash; new factions, endings, and cosmetics.' },
  { icon: 'map', title: 'New Dungeons & Mines', desc: 'Fresh hand-built dungeons, bosses, and themed mines added regularly to keep the grind evergreen.' },
  { icon: 'trophy', title: 'Ranked Seasons', desc: 'Seasonal ELO ladders with exclusive rewards, resetting the competitive arena each cycle.' },
  { icon: 'gift', title: 'New Festivals', desc: 'Rotating seasonal festivals beyond the launch ten, each retheming the capital with limited cosmetics.' },
];

const SEASONAL: { month: string; focus: string; icon: IconName }[] = [
  { month: 'January', focus: 'Kalendae New Year event + balance patch', icon: 'star' },
  { month: 'March', focus: 'Spring build jam + new dungeon drop', icon: 'landmark' },
  { month: 'May', focus: 'Arena season launch + ELO reset', icon: 'swords' },
  { month: 'July', focus: 'Aestas summer festival + cosmetic wave', icon: 'sparkles' },
  { month: 'October', focus: 'Lemuria Halloween retheme + horror dungeon', icon: 'skull' },
  { month: 'December', focus: 'Saturnalia year-end mega-event', icon: 'gift' },
];

const FEEDBACK: { step: string; title: string; desc: string }[] = [
  { step: '01', title: 'You Suggest', desc: 'Drop ideas in Discord\u2019s #suggestions channel or vote on community polls. Every voice is heard.' },
  { step: '02', title: 'We Triage', desc: 'The team reviews suggestions weekly, tagging the viable ones and ranking them by impact.' },
  { step: '03', title: 'Beta Tests', desc: 'Promising changes ship to closed beta first, where testers stress-test and refine them.' },
  { step: '04', title: 'Live & Iterate', desc: 'Shipped updates are monitored for feedback and follow-up tweaks in the next patch scroll.' },
];

const CSS = `
.rm-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.rm-hero { text-align: center; padding-block: clamp(1rem, 3vw, 2rem) 0; }
.rm-hero-inner { max-width: 760px; margin: 0 auto; }
.rm-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.rm-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; }
.rm-progress { display: inline-flex; align-items: center; gap: .6rem; margin-top: 1.5rem; padding: .55rem 1.2rem; border: 1px solid var(--border-strong); border-radius: 999px; background: rgba(18,18,18,.6); backdrop-filter: blur(8px); font-family: var(--font-display); font-size: .8rem; letter-spacing: .08em; color: var(--imperium-gold); }
.rm-progress-bar { width: 80px; height: 6px; border-radius: 999px; background: rgba(212,175,55,.15); overflow: hidden; }
.rm-progress-fill { height: 100%; width: 100%; background: linear-gradient(90deg, var(--imperium-gold-dark), var(--imperium-gold-light)); }

/* ---- Section head ---- */
.rm-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.rm-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.rm-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- Completed timeline ---- */
.rm-timeline { position: relative; max-width: 760px; margin: 0 auto; }
.rm-timeline-track { position: absolute; left: 19px; top: 10px; bottom: 10px; width: 2px; background: linear-gradient(180deg, transparent, var(--border-strong) 8%, var(--border-strong) 92%, transparent); z-index: 0; }
.rm-timeline-fill { position: absolute; left: 19px; top: 10px; width: 2px; bottom: 10px; background: linear-gradient(180deg, var(--imperium-gold-dark), var(--imperium-gold), var(--imperium-gold-light)); box-shadow: 0 0 12px rgba(212,175,55,.5); z-index: 0; }
.rm-tl-item { position: relative; display: grid; grid-template-columns: 40px 1fr; gap: 1.25rem; align-items: flex-start; padding: .85rem 0; z-index: 1; }
.rm-tl-node { position: relative; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: var(--imperium-onyx); border: 2px solid var(--imperium-gold); box-shadow: 0 0 0 4px var(--imperium-black), 0 0 18px rgba(212,175,55,.35); color: var(--imperium-gold); flex-shrink: 0; }
.rm-tl-body { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 1.1rem 1.35rem; backdrop-filter: blur(12px); transition: var(--transition); }
.rm-tl-item:hover .rm-tl-body { border-color: var(--border-strong); transform: translateX(6px); box-shadow: 0 16px 36px -20px rgba(0,0,0,.8); }
.rm-tl-top { display: flex; align-items: center; gap: .75rem; margin-bottom: .35rem; }
.rm-tl-phase { font-family: var(--font-display); font-size: .68rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--text-dim); }
.rm-tl-title { font-size: 1.1rem; font-weight: 700; color: var(--imperium-gold); }
.rm-tl-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }
@media (max-width: 480px) { .rm-tl-item { grid-template-columns: 34px 1fr; gap: .85rem; } .rm-tl-node { width: 34px; height: 34px; } }

/* ---- Current phases ---- */
.rm-current { display: flex; flex-direction: column; gap: 1.25rem; }
.rm-phase { display: grid; grid-template-columns: auto 1fr; gap: 1.25rem; align-items: center; padding: 1.5rem 1.75rem; background: linear-gradient(135deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); border-left: 4px solid var(--border); transition: var(--transition); }
.rm-phase.active { border-left-color: var(--imperium-gold); box-shadow: 0 0 0 1px rgba(212,175,55,.15); }
.rm-phase.next { border-left-color: var(--imperium-gold-light); }
.rm-phase.later { opacity: .85; }
.rm-phase-status { font-family: var(--font-display); font-size: .72rem; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: var(--imperium-gold); padding: .35rem .85rem; border: 1px solid var(--border-strong); border-radius: 999px; min-width: 72px; text-align: center; }
.rm-phase-title { font-size: 1.2rem; font-weight: 700; margin-bottom: .3rem; }
.rm-phase-desc { color: var(--text-muted); font-size: .92rem; line-height: 1.65; }
@media (max-width: 560px) { .rm-phase { grid-template-columns: 1fr; } }

/* ---- Future grid ---- */
.rm-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); }
.rm-card { padding: 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); display: flex; flex-direction: column; gap: .7rem; transition: var(--transition); position: relative; overflow: hidden; }
.rm-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); opacity: .5; transition: opacity var(--transition); }
.rm-card:hover { transform: translateY(-6px); border-color: var(--border-strong); box-shadow: 0 24px 56px -20px rgba(0,0,0,.8); }
.rm-card:hover::before { opacity: 1; }
.rm-card-icon { width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.rm-card-title { font-size: 1.1rem; font-weight: 700; color: var(--imperium-gold); }
.rm-card-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

/* ---- Seasonal ---- */
.rm-seasonal { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); }
.rm-month { padding: 1.4rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.rm-month:hover { border-color: var(--border-strong); transform: translateY(-3px); }
.rm-month-top { display: flex; align-items: center; gap: .6rem; margin-bottom: .65rem; }
.rm-month-icon { color: var(--imperium-gold); }
.rm-month-name { font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); font-size: .98rem; }
.rm-month-focus { color: var(--text-muted); font-size: .86rem; line-height: 1.6; }

/* ---- Feedback steps ---- */
.rm-steps { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
.rm-step { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.rm-step:hover { border-color: var(--border-strong); transform: translateY(-4px); }
.rm-step-num { font-family: var(--font-display); font-size: 2rem; font-weight: 900; background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1; margin-bottom: .6rem; }
.rm-step-title { font-size: 1.05rem; font-weight: 700; color: var(--imperium-gold); margin-bottom: .35rem; }
.rm-step-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.6; }
`;

export default function RoadmapPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="rm-page">
        {/* HERO */}
        <section className="rm-hero">
          <div className="rm-hero-inner">
            <Reveal>
              <span className="eyebrow">The March Forward</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="rm-title">
                The Road to <span className="text-gradient-gold">Launch</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="rm-lead">
                A transparent look at where Imperium stands today and what we are forging next. Ten
                phases are complete, the closed beta is live, and every date evolves with player
                feedback as we march toward 2026.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="rm-progress">
                <span>10 / 10 phases done</span>
                <span className="rm-progress-bar" aria-hidden>
                  <span className="rm-progress-fill" />
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        {/* COMPLETED TIMELINE */}
        <section>
          <Reveal className="rm-head">
            <span className="eyebrow">The Foundation</span>
            <h2>Ten Phases, Complete</h2>
            <p>Every brick of the empire has been laid. Here is the full build log &mdash; from conception to this very website.</p>
          </Reveal>
          <Reveal>
            <div className="rm-timeline">
              <div className="rm-timeline-track" aria-hidden />
              <div className="rm-timeline-fill" aria-hidden />
              {COMPLETED.map((p) => (
                <div className="rm-tl-item" key={p.n}>
                  <div className="rm-tl-node" aria-hidden>
                    <Icon name="check" size={18} />
                  </div>
                  <div className="rm-tl-body">
                    <div className="rm-tl-top">
                      <span className="rm-tl-phase">Phase {p.n}</span>
                    </div>
                    <h3 className="rm-tl-title">{p.title}</h3>
                    <p className="rm-tl-desc" dangerouslySetInnerHTML={{ __html: p.desc }} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* CURRENT / NEXT */}
        <section>
          <Reveal className="rm-head">
            <span className="eyebrow">Where We Stand</span>
            <h2>Beta &amp; Beyond</h2>
            <p>From the invite-only closed beta through polish to the full launch &mdash; the final stretch.</p>
          </Reveal>
          <div className="rm-current">
            {CURRENT.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <div className={`rm-phase ${p.state}`}>
                  <span className="rm-phase-status">{p.status}</span>
                  <div>
                    <h3 className="rm-phase-title">{p.title}</h3>
                    <p className="rm-phase-desc">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FUTURE CONTENT */}
        <section>
          <Reveal className="rm-head">
            <span className="eyebrow">Beyond Launch</span>
            <h2>Post-Launch Plans</h2>
            <p>Launch is only the beginning. New story arcs, dungeons, ranked seasons, and festivals are already on the anvil.</p>
          </Reveal>
          <div className="rm-grid">
            {FUTURE.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <article className="rm-card">
                  <span className="rm-card-icon" aria-hidden>
                    <Icon name={f.icon} size={24} />
                  </span>
                  <h3 className="rm-card-title">{f.title}</h3>
                  <p className="rm-card-desc">{f.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SEASONAL CALENDAR */}
        <section>
          <Reveal className="rm-head">
            <span className="eyebrow">The Yearly Rhythm</span>
            <h2>Seasonal Content Calendar</h2>
            <p>Six tentpole monthly updates anchor each year &mdash; a steady drumbeat of fresh content and festivals.</p>
          </Reveal>
          <div className="rm-seasonal">
            {SEASONAL.map((m, i) => (
              <Reveal key={m.month} delay={(i % 3) * 60}>
                <div className="rm-month">
                  <div className="rm-month-top">
                    <span className="rm-month-icon" aria-hidden>
                      <Icon name={m.icon} size={18} />
                    </span>
                    <span className="rm-month-name">{m.month}</span>
                  </div>
                  <p className="rm-month-focus">{m.focus}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FEEDBACK PROCESS */}
        <section>
          <Reveal className="rm-head">
            <span className="eyebrow">Built With You</span>
            <h2>How Feedback Becomes Updates</h2>
            <p>Every patch scroll is shaped by the legion. This is the path from your suggestion to a live update.</p>
          </Reveal>
          <div className="rm-steps">
            {FEEDBACK.map((s, i) => (
              <Reveal key={s.step} delay={i * 70}>
                <div className="rm-step">
                  <div className="rm-step-num">{s.step}</div>
                  <h3 className="rm-step-title">{s.title}</h3>
                  <p className="rm-step-desc">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Want a say in what gets forged next?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                Join the Beta Discord
              </a>
              <Link href="/blog" className="btn btn-outline">
                Read the Dev Blog
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
