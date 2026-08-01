'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

type Category = 'Announcements' | 'Updates' | 'Events' | 'Community';

interface NewsItem {
  date: string;
  title: string;
  category: Category;
  excerpt: string;
  readHref: string;
  pinned?: boolean;
}

const CATEGORIES: ('All' | Category)[] = [
  'All',
  'Announcements',
  'Updates',
  'Events',
  'Community',
];

const CATEGORY_META: Record<Category, { accent: string; glyph: string }> = {
  Announcements: { accent: '#d4af37', glyph: '✦' },
  Updates: { accent: '#3e7cb1', glyph: '◈' },
  Events: { accent: '#e0533a', glyph: '⚔' },
  Community: { accent: '#55ef9f', glyph: '⌘' },
};

/* ── News feed ──────────────────────────────────────────────────────────────
   Curated dispatches from the realm. Dates are deliberately historical-style
   to fit the Roman theme while remaining readable; the feed is the canonical
   list rendered by the filter. */
const NEWS: NewsItem[] = [
  {
    date: '29 July 2026',
    title: 'The Realm Prepares for Beta',
    category: 'Announcements',
    excerpt:
      'The first closed beta wave opens to legionnaires next month. Priority access goes to active Discord citizens and veteran voters — the walls of Rome are nearly built.',
    readHref: '/blog',
    pinned: true,
  },
  {
    date: '22 July 2026',
    title: 'Patch v0.9.3 — Economy Rebalance',
    category: 'Updates',
    excerpt:
      'Wealth tax brackets retuned, transaction tax lowered to 4%, and 14 new currency sinks added across the enchanting and cosmetics categories to harden against inflation.',
    readHref: '/blog',
  },
  {
    date: '15 July 2026',
    title: 'Saturnalia Festival Returns',
    category: 'Events',
    excerpt:
      'The midsummer festival of Saturnalia returns with seasonal cosmetics, doubled voting rewards, and a limited Contraband haul only available through the event window.',
    readHref: '/blog',
  },
  {
    date: '08 July 2026',
    title: 'Patch v0.9.2 — Combat & Crystals',
    category: 'Updates',
    excerpt:
      'ELO PvP matchmaking tightened, crystal socketing rebalanced, and three new boss phases added to the Colosseum dungeons. Full notes and reasoning in the dev blog.',
    readHref: '/blog',
  },
  {
    date: '01 July 2026',
    title: 'Community Spotlight: The Builders of Rome',
    category: 'Community',
    excerpt:
      'This month we celebrate the citizens sculpting the spawn, the dungeons, and the arena. A gallery of in-progress builds and the stories behind the marble.',
    readHref: '/blog',
  },
  {
    date: '24 June 2026',
    title: 'Patch v0.9.1 — The Forum Mercatorum',
    category: 'Updates',
    excerpt:
      'The trade exchange goes live with live price history, category search, and the secure trade window. Auction anti-snipe timers and the 5% treasury fee are detailed within.',
    readHref: '/blog',
  },
  {
    date: '17 June 2026',
    title: 'Roadmap to Launch Revealed',
    category: 'Announcements',
    excerpt:
      'The path from beta to the full 2026 launch is mapped. Four milestones, three beta phases, and the moment the gates of Rome swing open for everyone.',
    readHref: '/blog',
  },
  {
    date: '10 June 2026',
    title: 'Legion Recruitment Drive',
    category: 'Community',
    excerpt:
      'Founding legions are forming ahead of beta. Find your faction, swear your oath, and claim a founder title that endures across every prestige.',
    readHref: '/blog',
  },
];

/* ── Feature spotlights (evergreen cards) ─────────────────────────────────── */
const SPOTLIGHTS: { icon: IconName; title: string; desc: string; accent: string }[] = [
  {
    icon: 'landmark',
    title: 'The Economy, Explained',
    desc: 'Four currencies, ninety-eight sinks, and a tax system that keeps the grind sacred. A primer on how wealth works in the empire.',
    accent: '#d4af37',
  },
  {
    icon: 'swords',
    title: 'Inside ELO PvP',
    desc: 'A true rating system where skill — not store gear — decides the victor. How the arena ladder works and what the season rewards.',
    accent: '#e0533a',
  },
  {
    icon: 'scroll',
    title: 'The Branching Epic',
    desc: 'Fifty chapters, four factions, multiple endings. A look at how your choices reshape Rome and the cosmetics you carry forever.',
    accent: '#3e7cb1',
  },
];

/* ── Dev blog teasers ─────────────────────────────────────────────────────── */
const BLOG_TEASERS: { date: string; title: string; tag: string }[] = [
  { date: '26 July 2026', title: 'Designing 98 Currency Sinks', tag: 'Design' },
  { date: '19 July 2026', title: 'Why Grind Beats Gold', tag: 'Philosophy' },
  { date: '12 July 2026', title: 'Building the Auction House', tag: 'Engineering' },
];

const CSS = `
  /* ===================== PAGE HEAD ===================== */
  .news-head { text-align: center; max-width: 780px; margin: 0 auto 3.5rem; }
  .news-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
  .news-lead { font-size: 1.1rem; color: var(--text-muted); line-height: 1.75; }

  /* ===================== FEATURED / PINNED ===================== */
  .news-featured { margin-bottom: 3rem; }
  .featured-card { position: relative; overflow: hidden; padding: clamp(1.75rem, 4vw, 2.75rem); border-color: var(--border-strong); }
  .featured-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); }
  .featured-glyph { font-size: 2rem; color: var(--imperium-gold); margin-bottom: 0.85rem; }
  .featured-meta { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 0.85rem; }
  .featured-cat { font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--imperium-gold); padding: 0.3rem 0.75rem; border: 1px solid var(--border-strong); border-radius: 999px; background: rgba(212,175,55,0.08); }
  .featured-pin { font-family: var(--font-display); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--imperium-blood-light); padding: 0.25rem 0.65rem; border: 1px solid rgba(139,0,0,0.4); border-radius: 999px; background: rgba(139,0,0,0.15); }
  .featured-date { font-size: 0.82rem; color: var(--text-dim); }
  .featured-title { font-size: clamp(1.5rem, 3.5vw, 2.1rem); font-weight: 900; margin-bottom: 0.85rem; line-height: 1.15; }
  .featured-excerpt { color: var(--text-muted); font-size: 1rem; line-height: 1.75; max-width: 680px; margin-bottom: 1.25rem; }

  /* ===================== FILTER BAR ===================== */
  .filter-bar { display: flex; flex-wrap: wrap; gap: 0.6rem; justify-content: center; margin-bottom: 2.5rem; }
  .filter-btn { font-family: var(--font-body); font-size: 0.85rem; font-weight: 600; letter-spacing: 0.02em; padding: 0.55rem 1.15rem; border-radius: 999px; border: 1px solid var(--border); background: rgba(26,25,23,0.5); color: var(--text-muted); cursor: pointer; transition: var(--transition); }
  .filter-btn:hover { color: var(--imperium-gold); border-color: var(--border-strong); background: rgba(212,175,55,0.08); }
  .filter-btn.active { color: #1a1208; background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark)); border-color: transparent; box-shadow: 0 8px 24px -8px rgba(212,175,55,0.5); }
  .filter-count { margin-left: 0.4rem; font-family: var(--font-mono); font-size: 0.72rem; opacity: 0.7; }

  /* ===================== NEWS FEED ===================== */
  .news-feed { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
  .news-card { display: flex; flex-direction: column; gap: 0.6rem; padding: 1.5rem; height: 100%; position: relative; overflow: hidden; }
  .news-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--cat-accent); opacity: 0.7; transition: opacity var(--transition); }
  .news-card:hover::before { opacity: 1; }
  .news-card-meta { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; }
  .news-cat { display: inline-flex; align-items: center; gap: 0.35rem; font-family: var(--font-display); font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cat-accent); }
  .news-cat-glyph { font-size: 0.8rem; }
  .news-date { font-size: 0.78rem; color: var(--text-dim); }
  .news-card-title { font-size: 1.18rem; font-weight: 700; line-height: 1.2; transition: color var(--transition); }
  .news-card:hover .news-card-title { color: var(--cat-accent); }
  .news-excerpt { color: var(--text-muted); font-size: 0.88rem; line-height: 1.65; flex: 1; }
  .news-read { display: inline-flex; align-items: center; gap: 0.4rem; font-family: var(--font-display); font-size: 0.76rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--cat-accent); font-weight: 600; margin-top: 0.35rem; transition: gap var(--transition); }
  .news-card:hover .news-read { gap: 0.65rem; }

  /* ===================== SPOTLIGHTS ===================== */
  .news-section { margin-top: clamp(3.5rem, 8vw, 5.5rem); }
  .news-block-head { text-align: center; max-width: 680px; margin: 0 auto 2.5rem; }
  .news-block-title { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: 0.6rem; }
  .news-block-lead { color: var(--text-muted); font-size: 1rem; line-height: 1.7; }
  .spotlight-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
  .spotlight { display: flex; flex-direction: column; gap: 0.6rem; border-top: 2px solid var(--spot-accent); }
  .spotlight-icon { width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--spot-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--spot-accent) 30%, transparent); color: var(--spot-accent); margin-bottom: 0.35rem; }
  .spotlight-title { font-size: 1.15rem; font-weight: 700; }
  .spotlight-desc { color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; }

  /* ===================== DEV BLOG TEASERS ===================== */
  .blog-list { display: flex; flex-direction: column; gap: 0.85rem; max-width: 760px; margin: 0 auto; }
  .blog-row { display: flex; align-items: center; gap: 1.25rem; padding: 1.1rem 1.35rem; flex-wrap: wrap; }
  .blog-date { font-family: var(--font-mono); font-size: 0.78rem; color: var(--text-dim); white-space: nowrap; flex-shrink: 0; min-width: 110px; }
  .blog-title { flex: 1; min-width: 200px; font-size: 1rem; font-weight: 600; color: var(--text); transition: color var(--transition); }
  .blog-row:hover .blog-title { color: var(--imperium-gold); }
  .blog-tag { font-family: var(--font-display); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--imperium-gold); padding: 0.25rem 0.65rem; border: 1px solid var(--border); border-radius: 999px; background: rgba(212,175,55,0.06); }
  .blog-arrow { color: var(--imperium-gold); font-size: 1rem; opacity: 0.6; transition: transform var(--transition), opacity var(--transition); }
  .blog-row:hover .blog-arrow { transform: translateX(4px); opacity: 1; }

  /* ===================== EMPTY STATE ===================== */
  .news-empty { text-align: center; padding: 3rem 1.5rem; color: var(--text-muted); }
  .news-empty-glyph { font-size: 2rem; color: var(--imperium-gold); opacity: 0.5; margin-bottom: 0.85rem; }

  /* ===================== CTA ===================== */
  .news-cta { margin-top: clamp(3.5rem, 8vw, 5.5rem); text-align: center; padding: clamp(2.25rem, 5vw, 3.5rem); display: flex; flex-direction: column; align-items: center; gap: 0.85rem; }
  .news-cta-mark { font-size: 2.5rem; color: var(--imperium-gold); }
  .news-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
  .news-cta p { color: var(--text-muted); max-width: 560px; line-height: 1.75; }
  .news-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.6rem; }

  @media (max-width: 560px) {
    .blog-date { min-width: 0; width: 100%; }
  }
`;

export default function NewsPage() {
  const [filter, setFilter] = useState<'All' | Category>('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return NEWS;
    return NEWS.filter((item) => item.category === filter);
  }, [filter]);

  const countFor = (cat: 'All' | Category) =>
    cat === 'All' ? NEWS.length : NEWS.filter((n) => n.category === cat).length;

  // The pinned/featured item is shown in its own card above. When viewing "All",
  // exclude it from the grid to avoid duplication; under a specific category it
  // re-appears so the filtered view is complete.
  const featured = NEWS.find((n) => n.pinned) ?? NEWS[0];
  const feedItems =
    filter === 'All' ? filtered.filter((n) => n !== featured) : filtered;

  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* ───────────── HEADER ───────────── */}
      <section className="news-head">
        <Reveal>
          <span className="eyebrow">News</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="news-title">
            Dispatches from<br />
            <span className="text-gradient-gold">the empire</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="news-lead">
            Launch milestones, patch notes, community spotlights, and the development blog. Every
            bulletin from the realm, gathered in one place.
          </p>
        </Reveal>
      </section>

      {/* ───────────── FEATURED ───────────── */}
      <Reveal className="news-featured">
        <article className="card featured-card">
          <div className="featured-glyph" aria-hidden>{CATEGORY_META[featured.category].glyph}</div>
          <div className="featured-meta">
            <span className="featured-cat">{featured.category}</span>
            {featured.pinned ? <span className="featured-pin">★ Pinned</span> : null}
            <span className="featured-date">{featured.date}</span>
          </div>
          <h2 className="featured-title">{featured.title}</h2>
          <p className="featured-excerpt">{featured.excerpt}</p>
          <Link href={featured.readHref} className="btn btn-gold">
            Read the dispatch
          </Link>
        </article>
      </Reveal>

      {/* ───────────── FILTER + FEED ───────────── */}
      <Reveal>
        <div className="filter-bar" role="tablist" aria-label="Filter news by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={filter === cat}
              className={`filter-btn${filter === cat ? ' active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
              <span className="filter-count">{countFor(cat)}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {feedItems.length > 0 ? (
        <div className="news-feed">
          {feedItems.map((item, i) => {
            const meta = CATEGORY_META[item.category];
            return (
              <Reveal key={`${item.title}-${item.date}`} delay={(i % 3) * 70}>
                <article
                  className="card card-hover news-card"
                  style={{ ['--cat-accent' as string]: meta.accent } as React.CSSProperties}
                >
                  <div className="news-card-meta">
                    <span className="news-cat">
                      <span className="news-cat-glyph" aria-hidden>{meta.glyph}</span>
                      {item.category}
                    </span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <h3 className="news-card-title">{item.title}</h3>
                  <p className="news-excerpt">{item.excerpt}</p>
                  <Link href={item.readHref} className="news-read">
                    Read more <span aria-hidden>→</span>
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <div className="news-empty">
          <div className="news-empty-glyph" aria-hidden>✦</div>
          <p>No dispatches in this category yet. Check back as the launch approaches.</p>
        </div>
      )}

      {/* ───────────── FEATURE SPOTLIGHTS ───────────── */}
      <section className="news-section">
        <Reveal className="news-block-head">
          <span className="eyebrow">In Focus</span>
          <h2 className="news-block-title">Feature spotlights</h2>
          <p className="news-block-lead">
            Evergreen primers on the systems that define the realm — worth a read no matter the date.
          </p>
        </Reveal>
        <div className="spotlight-grid">
          {SPOTLIGHTS.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 70}>
              <article
                className="card card-hover spotlight"
                style={{ ['--spot-accent' as string]: s.accent } as React.CSSProperties}
              >
                <div className="spotlight-icon" aria-hidden>
                  <Icon name={s.icon} size={24} />
                </div>
                <h3 className="spotlight-title">{s.title}</h3>
                <p className="spotlight-desc">{s.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── DEV BLOG TEASERS ───────────── */}
      <section className="news-section">
        <Reveal className="news-block-head">
          <span className="eyebrow">From the Forge</span>
          <h2 className="news-block-title">Development blog</h2>
          <p className="news-block-lead">
            Long-form notes from the builders of Rome — the reasoning behind the grind, the economy,
            and every system you&apos;ll touch.
          </p>
        </Reveal>
        <div className="blog-list">
          {BLOG_TEASERS.map((b, i) => (
            <Reveal key={b.title} delay={(i % 3) * 60}>
              <Link href="/blog" className="card card-hover blog-row">
                <span className="blog-date">{b.date}</span>
                <span className="blog-title">{b.title}</span>
                <span className="blog-tag">{b.tag}</span>
                <span className="blog-arrow" aria-hidden>→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <Reveal>
        <section className="card card-accent news-cta">
          <div className="news-cta-mark" aria-hidden>✦</div>
          <span className="eyebrow">Stay Informed</span>
          <h2>The freshest news lives in Discord</h2>
          <p>
            Dispatches land here as we approach and pass the 2026 launch — but the day-to-day lives
            in the legion. Join us and help shape what we report on.
          </p>
          <div className="news-cta-actions">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Join the Legion
            </a>
            <Link href="/blog" className="btn btn-outline">
              Read the dev blog
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
