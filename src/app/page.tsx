import Link from 'next/link';
import type { Metadata } from 'next';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import LiveStats from '@/components/LiveStats';
import { Icon, type IconName } from '@/components/ui';
import { PROGRESSION } from '@/lib/gamedata';

export const metadata: Metadata = {
  title: 'Imperium — Rome-Themed OP Prison Minecraft Server',
  description:
    'Climb ten ranks from Plebeian to Imperator in a Rome-themed OP prison where grind matters more than money. Free-to-play, true economy, skill-based PvP, and zero pay-to-win. Coming 2026.',
  alternates: { canonical: '/' },
};

const FEATURES: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'hammer',
    title: 'Grind-Based Progression',
    desc: 'No shortcuts. Climb ten ranks from Plebeian to Imperator through sheer effort and dedication.',
  },
  {
    icon: 'scale',
    title: 'True Player Economy',
    desc: 'You set the prices. A living, player-driven marketplace where wealth comes from work, not wallets.',
  },
  {
    icon: 'swords',
    title: 'Skill-Based PvP',
    desc: 'Prove yourself in the arena. Combat where your reflexes and strategy decide who stands victorious.',
  },
  {
    icon: 'scroll',
    title: 'Branching Story',
    desc: 'Four factions. Your choices reshape Rome with multiple endings, cosmetics, and consequences.',
  },
  {
    icon: 'crown',
    title: 'Prestige System',
    desc: 'Reach Emperor, then reset to ascend through eight historical eras. Cosmetics carry over forever.',
  },
  {
    icon: 'sparkles',
    title: 'Zero Pay-to-Win',
    desc: 'Store cosmetics and quality-of-life only. Grind is king — money never buys power.',
  },
];

const PILLARS = [
  { stat: '10', label: 'Ranks to climb' },
  { stat: '8', label: 'Historical eras' },
  { stat: '4', label: 'Story factions' },
  { stat: '0%', label: 'Pay-to-win' },
];

const CSS = `
.hero{position:relative;padding-block:clamp(4rem,12vh,8rem) clamp(3rem,8vh,5rem);overflow:hidden;border-bottom:1px solid var(--border);}
.hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 70% 60% at 50% 0%,rgba(212,175,55,.14),transparent 65%),radial-gradient(ellipse 50% 40% at 85% 30%,rgba(139,0,0,.1),transparent 60%);pointer-events:none;}
.hero-inner{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;max-width:900px;}
.hero-title{font-size:clamp(2.6rem,8vw,5rem);font-weight:900;line-height:1.05;margin-bottom:1.5rem;text-shadow:0 8px 40px rgba(0,0,0,.5);}
.hero-sub{font-size:clamp(1rem,2vw,1.25rem);color:var(--text);opacity:.88;max-width:640px;line-height:1.75;margin-bottom:2.25rem;}
.hero-ctas{display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-bottom:3rem;}
.pillars{display:grid;grid-template-columns:repeat(4,1fr);gap:1rem;}
.pillar{text-align:center;padding:1.75rem 1rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);backdrop-filter:blur(12px);transition:var(--transition);}
.pillar:hover{border-color:var(--border-strong);transform:translateY(-4px);}
.pillar-stat{font-family:var(--font-display);font-size:clamp(2rem,4vw,2.75rem);font-weight:900;background:linear-gradient(135deg,#f5e1a4,var(--imperium-gold));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;line-height:1;}
.pillar-label{margin-top:.5rem;font-size:.85rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;}
.section-head{max-width:640px;margin:0 auto 3rem;text-align:center;display:block;}
.section-title{font-size:clamp(1.75rem,4vw,2.5rem);font-weight:900;margin-bottom:1rem;}
.section-lead{color:var(--text-muted);font-size:1.05rem;}
.feature-grid{display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));}
.feature-card{height:100%;}
.feature-icon{font-size:2rem;margin-bottom:1rem;width:56px;height:56px;display:grid;place-items:center;border-radius:var(--radius-md);background:rgba(212,175,55,.1);border:1px solid var(--border);color:var(--imperium-gold);}
.feature-title{font-size:1.2rem;margin-bottom:.6rem;}
.feature-desc{color:var(--text-muted);font-size:.92rem;line-height:1.7;}
.ladder{max-width:720px;margin:0 auto 2rem;background:var(--bg-card);border:1px solid var(--border);border-radius:var(--radius-lg);overflow:hidden;backdrop-filter:blur(14px);}
.ladder-row{display:grid;grid-template-columns:80px 1fr auto;align-items:center;gap:1rem;padding:1rem 1.5rem;border-bottom:1px solid rgba(212,175,55,.08);transition:var(--transition);}
.ladder-row:last-child{border-bottom:none;}
.ladder-row:hover{background:rgba(212,175,55,.05);}
.ladder-roman{font-family:var(--font-display);font-size:1.4rem;font-weight:800;}
.ladder-title{font-weight:600;color:var(--text);}
.ladder-tier{font-size:.78rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:.05em;}
.ladder-cta{text-align:center;}
.cta-card{position:relative;border-radius:var(--radius-xl);border:1px solid var(--border-strong);overflow:hidden;padding:clamp(2.5rem,6vw,4.5rem);text-align:center;}
.cta-bg{position:absolute;inset:0;background:radial-gradient(ellipse 60% 80% at 50% 0%,rgba(212,175,55,.18),transparent 60%),linear-gradient(135deg,rgba(139,0,0,.12),transparent 50%);}
.cta-content{position:relative;z-index:2;max-width:560px;margin:0 auto;display:flex;flex-direction:column;align-items:center;}
.cta-title{font-size:clamp(1.75rem,4vw,2.5rem);font-weight:900;margin-bottom:1rem;}
.cta-text{color:var(--text);opacity:.88;margin-bottom:2rem;line-height:1.7;}
.cta-buttons{display:flex;gap:1rem;flex-wrap:wrap;justify-content:center;}
@media (max-width:720px){.pillars{grid-template-columns:repeat(2,1fr);}}
@media (max-width:560px){.ladder-row{grid-template-columns:64px 1fr;}.ladder-tier{grid-column:1 / -1;grid-row:2;padding-left:64px;margin-top:-.5rem;}}
`;

export default function HomePage() {
  const showcase = PROGRESSION.filter((r) => [1, 3, 5, 7, 9, 10].includes(r.id));

  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden />
        <div className="container-px hero-inner">
          <Reveal>
            <span className="eyebrow">Rome-Themed OP Prison · Coming 2026</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="hero-title">
              Forging Empires,<br />
              <span className="text-gradient-gold">One Grind at a Time</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="hero-sub">
              Rise from a nameless Plebeian to a legendary Imperator in a Rome-themed Minecraft
              prison where grit outshines gold. A true economy, branching stories, and cosmetics
              that endure across the ages.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="hero-ctas">
              <a
                href="https://discord.gg/9qdP3Uqx3q"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Join the Legion
              </a>
              <Link href="/features" className="btn btn-outline">
                Explore Features
              </Link>
            </div>
          </Reveal>
          <Reveal delay={450}>
            <LiveStats />
          </Reveal>
        </div>
      </section>

      {/* PILLARS */}
      <section className="section-pad container-px">
        <div className="pillars">
          {PILLARS.map((p, i) => (
            <Reveal key={p.label} delay={i * 80} className="pillar">
              <div className="pillar-stat">{p.stat}</div>
              <div className="pillar-label">{p.label}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="section-pad">
        <div className="container-px">
          <Reveal className="section-head">
            <span className="eyebrow">The Imperium Way</span>
            <h2 className="section-title">Where Grind Beats Gold</h2>
            <p className="section-lead">
              Six pillars that make Imperium a different kind of prison server — one built for the
              long haul.
            </p>
          </Reveal>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <article className="card card-hover feature-card">
                  <div className="feature-icon" aria-hidden>
                    <Icon name={f.icon} size={26} />
                  </div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRESSION PREVIEW */}
      <section className="section-pad">
        <div className="container-px">
          <Reveal className="section-head">
            <span className="eyebrow">The Climb</span>
            <h2 className="section-title">Plebeian to Imperator</h2>
            <p className="section-lead">
              Ten ranks. One unforgettable ascent through Roman history — each tier a new material
              to master.
            </p>
          </Reveal>
          <Reveal>
            <div className="ladder">
              {showcase.map((r) => (
                <div key={r.id} className="ladder-row">
                  <span className="ladder-roman" style={{ color: r.color }}>
                    {r.roman}
                  </span>
                  <span className="ladder-title">Rank {r.roman}</span>
                  <span className="ladder-tier">×{r.multiplier.toFixed(1)} multiplier</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="ladder-cta">
              <Link href="/progression" className="btn btn-outline">
                View all 10 ranks
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad">
        <div className="container-px">
          <Reveal>
            <div className="cta-card">
              <div className="cta-bg" aria-hidden />
              <div className="cta-content">
                <span className="eyebrow">Your Empire Awaits</span>
                <h2 className="cta-title">Ready to build your legacy?</h2>
                <p className="cta-text">
                  Join a community shaping the launch — vote on cosmetics, debate strategy, and
                  choose how Rome falls.
                </p>
                <div className="cta-buttons">
                  <a
                    href="https://discord.gg/9qdP3Uqx3q"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    Join Discord
                  </a>
                  <Link href="/leaderboards" className="btn btn-outline">
                    See the Champions
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
