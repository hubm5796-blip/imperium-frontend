'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';

/* ── Roman Colosseum imagery (Unsplash, https — CSP-safe for background-image). */
const FEATURED_IMG =
  'https://images.unsplash.com/photo-1555993539-1732b0258235?auto=format&fit=crop&w=1600&q=80';

type Category = 'Development' | 'Community' | 'Lore' | 'Updates' | 'Guides';

interface Post {
  id: number;
  category: Category;
  title: string;
  excerpt: string;
  date: string;
  read: string;
  icon: IconName;
  accent: string;
  featured?: boolean;
}

const CATEGORIES: ('All' | Category)[] = [
  'All',
  'Development',
  'Community',
  'Lore',
  'Updates',
  'Guides',
];

const FEATURED: Post = {
  id: 0,
  category: 'Development',
  title: 'Forging the Empire — Our Vision for a Grind-First Rome',
  excerpt:
    'Why we are building a zero-pay-to-win, grind-first Rome-themed prison server where effort outshines gold. A look at the founding philosophy, the ten-rank ladder, and what makes Imperium unlike any server before it.',
  date: 'Coming with launch',
  read: '8 min read',
  icon: 'crown',
  accent: '#f5e1a4',
  featured: true,
};

const POSTS: Post[] = [
  {
    id: 1,
    category: 'Development',
    title: 'Designing the Ten-Rank Ladder',
    excerpt:
      'How we themed each rank — Plebeian to Imperator — to a Minecraft mining tier, from cold stone to mythic netherite, and tuned the multipliers to keep the climb meaningful.',
    date: 'Coming soon',
    read: '6 min',
    icon: 'pickaxe',
    accent: '#d7a878',
  },
  {
    id: 2,
    category: 'Community',
    title: 'Citizens of the Week — First Spotlight',
    excerpt:
      'Meet the grinders, builders, and gladiators shaping the early legion. A celebration of the players forging the empire before a single stone has been mined on launch day.',
    date: 'Coming soon',
    read: '4 min',
    icon: 'users',
    accent: '#3f74c4',
  },
  {
    id: 3,
    category: 'Lore',
    title: 'Eight Eras of History — The Prestige Cycle',
    excerpt:
      'From the Early Republic to the Renaissance, a look at the eight historical eras your cosmetics will travel through as you ascend the prestige ladder again and again.',
    date: 'Coming soon',
    read: '7 min',
    icon: 'scroll',
    accent: '#b06bd6',
  },
  {
    id: 4,
    category: 'Updates',
    title: 'Patch Scroll I — Closed Beta Notes',
    excerpt:
      'The first balance pass: economy tuning, ELO matchmaking tweaks, crystal socket math, and the Saturnalia festival rework. Everything changing as we march toward launch.',
    date: 'Coming soon',
    read: '5 min',
    icon: 'scroll',
    accent: '#17b978',
  },
  {
    id: 5,
    category: 'Guides',
    title: 'The New Citizen\u2019s Handbook',
    excerpt:
      'From your first denarius to your first rank-up: a step-by-step guide to surviving your opening hours in the mines, choosing a faction, and joining the legion.',
    date: 'Coming soon',
    read: '9 min',
    icon: 'landmark',
    accent: '#e0533a',
  },
  {
    id: 6,
    category: 'Lore',
    title: 'The Fall of Rome — How Your Choices Reshape It',
    excerpt:
      'A branching fifty-chapter epic with multiple endings. How faction allegiance, civic deeds, and arena glory lock and unlock content — and reward cosmetics no one else can wear.',
    date: 'Coming soon',
    read: '8 min',
    icon: 'scroll',
    accent: '#b06bd6',
  },
];

const CSS = `
.bl-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.bl-hero { text-align: center; padding-block: clamp(1rem, 3vw, 2rem) 0; }
.bl-hero-inner { max-width: 760px; margin: 0 auto; }
.bl-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.bl-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; }

/* ---- Featured card ---- */
.bl-featured { position: relative; border-radius: var(--radius-xl); overflow: hidden; border: 1px solid var(--border-strong); min-height: 360px; display: flex; align-items: flex-end; isolation: isolate; }
.bl-featured-img { position: absolute; inset: 0; z-index: -2; background-image: url('${FEATURED_IMG}'); background-size: cover; background-position: center; filter: brightness(.5) saturate(.85) contrast(1.05); }
.bl-featured-overlay { position: absolute; inset: 0; z-index: -1; background: radial-gradient(ellipse 70% 90% at 30% 100%, rgba(10,10,10,.95), transparent 65%), linear-gradient(90deg, rgba(10,10,10,.9) 0%, rgba(10,10,10,.5) 55%, rgba(10,10,10,.2) 100%); }
.bl-featured-body { padding: clamp(1.75rem, 4vw, 3rem); max-width: 640px; }
.bl-featured-tag { display: inline-flex; align-items: center; gap: .4rem; font-family: var(--font-display); font-size: .68rem; letter-spacing: .2em; text-transform: uppercase; color: var(--imperium-gold); padding: .35rem .8rem; border: 1px solid var(--border-strong); border-radius: 999px; background: rgba(18,18,18,.6); backdrop-filter: blur(8px); margin-bottom: 1rem; }
.bl-featured-title { font-size: clamp(1.6rem, 3.8vw, 2.5rem); font-weight: 900; line-height: 1.1; margin-bottom: .9rem; text-shadow: 0 8px 30px rgba(0,0,0,.7); }
.bl-featured-excerpt { color: var(--imperium-marble); opacity: .92; font-size: 1.02rem; line-height: 1.7; margin-bottom: 1.4rem; }
.bl-featured-meta { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
.bl-featured-meta .bl-read { display: inline-flex; align-items: center; gap: .4rem; color: var(--text-dim); font-family: var(--font-mono); font-size: .8rem; }

/* ---- Filter chips ---- */
.bl-filters { display: flex; flex-wrap: wrap; gap: .6rem; justify-content: center; }
.bl-chip { display: inline-flex; align-items: center; gap: .4rem; padding: .55rem 1.2rem; border-radius: 999px; border: 1px solid var(--border); background: rgba(212,175,55,.05); color: var(--text-muted); font-family: var(--font-display); font-size: .78rem; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; cursor: pointer; transition: var(--transition); }
.bl-chip:hover { border-color: var(--border-strong); color: var(--imperium-gold); transform: translateY(-2px); }
.bl-chip.is-active { background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark)); color: #1a1208; border-color: transparent; box-shadow: 0 8px 24px -8px rgba(212,175,55,.5); }

/* ---- Card grid ---- */
.bl-grid { display: grid; gap: 1.4rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 330px), 1fr)); }
.bl-card { height: 100%; display: flex; flex-direction: column; padding: 1.75rem; background: linear-gradient(180deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition); }
.bl-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--card-accent), transparent); opacity: .55; transition: opacity var(--transition); }
.bl-card:hover { transform: translateY(-6px); border-color: color-mix(in srgb, var(--card-accent) 55%, var(--border)); box-shadow: 0 24px 56px -20px rgba(0,0,0,.8); }
.bl-card:hover::before { opacity: 1; }
.bl-card-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.1rem; }
.bl-card-icon { width: 48px; height: 48px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--card-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--card-accent) 30%, transparent); color: var(--card-accent); }
.bl-card-cat { font-family: var(--font-display); font-size: .66rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--card-accent); }
.bl-card-title { font-size: 1.2rem; font-weight: 700; line-height: 1.25; margin-bottom: .65rem; }
.bl-card-excerpt { color: var(--text-muted); font-size: .92rem; line-height: 1.7; flex: 1; }
.bl-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1.25rem; padding-top: 1rem; border-top: 1px solid var(--border); }
.bl-card-date { font-family: var(--font-mono); font-size: .78rem; color: var(--text-dim); }
.bl-card-read { display: inline-flex; align-items: center; gap: .35rem; font-size: .78rem; color: var(--text-muted); }
.bl-empty { grid-column: 1 / -1; text-align: center; padding: 3rem 1.5rem; color: var(--text-muted); border: 1px dashed var(--border); border-radius: var(--radius-lg); }

/* ---- CTA ---- */
.bl-cta { text-align: center; }
`;

export default function BlogPage() {
  const [filter, setFilter] = useState<'All' | Category>('All');
  const visible = filter === 'All' ? POSTS : POSTS.filter((p) => p.category === filter);

  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="bl-page">
        {/* HERO */}
        <section className="bl-hero">
          <div className="bl-hero-inner">
            <Reveal>
              <span className="eyebrow">The Imperial Chronicle</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="bl-title">
                Dispatches from the <span className="text-gradient-gold">Empire</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="bl-lead">
                Development logs, patch scrolls, community spotlights, and tales of Roman history.
                New dispatches arrive as we march toward the 2026 launch &mdash; every word forged
                by the team building Imperium.
              </p>
            </Reveal>
          </div>
        </section>

        {/* FEATURED */}
        <Reveal>
          <article className="bl-featured">
            <div className="bl-featured-img" aria-hidden />
            <div className="bl-featured-overlay" aria-hidden />
            <div className="bl-featured-body">
              <span className="bl-featured-tag">
                <Icon name="crown" size={13} /> Featured &middot; {FEATURED.category}
              </span>
              <h2 className="bl-featured-title text-gradient-hero">{FEATURED.title}</h2>
              <p className="bl-featured-excerpt">{FEATURED.excerpt}</p>
              <div className="bl-featured-meta">
                <span className="bl-read">
                  <Icon name="clock" size={14} /> {FEATURED.date}
                </span>
                <span className="bl-read">
                  <Icon name="scroll" size={14} /> {FEATURED.read}
                </span>
                <Link href="/blog" className="btn btn-gold" aria-disabled>
                  Read the dispatch
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        {/* FILTERS */}
        <Reveal>
          <div className="bl-filters" role="tablist" aria-label="Filter posts by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`bl-chip${filter === c ? ' is-active' : ''}`}
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        {/* GRID */}
        <div className="bl-grid">
          {visible.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 70} style={{ ['--card-accent' as string]: post.accent }}>
              <article className="bl-card">
                <div className="bl-card-top">
                  <div className="bl-card-icon" aria-hidden>
                    <Icon name={post.icon} size={22} />
                  </div>
                  <span className="bl-card-cat">{post.category}</span>
                </div>
                <h3 className="bl-card-title">{post.title}</h3>
                <p className="bl-card-excerpt">{post.excerpt}</p>
                <div className="bl-card-foot">
                  <span className="bl-card-date">{post.date}</span>
                  <span className="bl-card-read">
                    <Icon name="clock" size={13} /> {post.read}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
          {visible.length === 0 && (
            <p className="bl-empty">No dispatches in this category yet &mdash; check back as launch approaches.</p>
          )}
        </div>

        {/* CTA */}
        <Reveal>
          <div className="bl-cta">
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Want these dispatches the moment they are carved into stone?
            </p>
            <a
              href="https://discord.gg/9qdP3Uqx3q"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Join the Legion on Discord
            </a>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
