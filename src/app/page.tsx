import Link from 'next/link';
import type { Metadata } from 'next';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import LiveStats from '@/components/LiveStats';
import StatBar, { type StatItem } from '@/components/StatBar';
import { Icon, type IconName } from '@/components/ui';
import { DONOR_TIERS, PROGRESSION } from '@/lib/gamedata';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Imperium — Rome-Themed OP Prison Minecraft Server',
  description:
    'Climb ten ranks (I\u2013X) at launch \u2014 100 more planned \u2014 in a Rome-themed OP prison where grind matters more than money. Free-to-play, true economy, skill-based PvP, and zero pay-to-win. Coming 2026.',
  alternates: { canonical: '/' },
};

/* ── Hero uses a pure CSS Roman marble/stone gradient — no stock photo.
   Dark stone texture + warm gold/blood ambient glows + subtle grain. */
const HERO_IMG = '';
const CTA_IMG = '';

const FEATURES: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'hammer',
    title: 'Grind-Based Progression',
    desc: 'No shortcuts. Climb ten ranks (I\u2013X) at launch through sheer effort and dedication.',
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
    desc: 'Reach Rank X, then reset to climb again \u2014 8 historical prestige eras. Cosmetics carry over forever.',
  },
  {
    icon: 'shield',
    title: 'Custom Enchantments',
    desc: 'Over a hundred Roman-themed enchantments — Mars\u2019 Fury, Vulcan\u2019s Forge — each with real impact.',
  },
  {
    icon: 'palette',
    title: 'Persistent Cosmetics',
    desc: 'Earn trails, hats, and kill effects through achievement. They persist across every prestige.',
  },
  {
    icon: 'sparkles',
    title: 'Zero Pay-to-Win',
    desc: 'Store cosmetics and quality-of-life only. Grind is king — money never buys power.',
  },
];

const STATS: StatItem[] = [
  { value: 10, label: 'Ranks to Climb', glyph: '\u2726' },
  { value: 126, label: 'Enchantments', glyph: '\u2694' },
  { value: 50, label: 'Story Chapters', glyph: '\u271D' },
  { value: 45, label: 'Languages', glyph: '\u2630' },
  { value: 4, label: 'Story Factions', glyph: '\u262D' },
  { value: 8, label: 'Prestige Eras', glyph: '\u262F' },
];

/* Homepage showcase: a 4-tier slice of the REAL donor ladder (synced from
   DonorTier.kt via @/lib/gamedata). The full set lives on /store. Servus is
   the free tier; these four span the paid range. */
const HOME_TIER_IDS = ['PEREGRINUS', 'PLEBEIAN', 'PATRICIAN', 'IMPERATOR'] as const;
const FEATURED_TIER_ID = 'PATRICIAN';
const HOME_TIERS = DONOR_TIERS.filter((t) =>
  (HOME_TIER_IDS as readonly string[]).includes(t.id)
);

/* Progression journey beats — accurate to the 10-rank launch ladder.
   Ranks I–X have no thematic names, so these are milestones plus the
   post-launch roadmap (no fabricated stage names). */
const JOURNEY: { stage: string; note: string; rank: string }[] = [
  { stage: 'Rank I', rank: 'I', note: 'Begin the climb — mine your first Denarius.' },
  { stage: 'Rank V', rank: 'V', note: 'Mid-tier mines, better ores, and higher multipliers.' },
  { stage: 'Rank X', rank: 'X', note: 'The launch cap — all 10 ranks conquered.' },
  { stage: 'Post-Launch', rank: '\u221E', note: '100 ranks planned after launch, plus 8 prestige eras.' },
];

const CSS = `
/* ───────────── Full-bleed helper ─────────────
   SiteLayout wraps content in a padded .site-main (max 1240px).
   .bleed breaks out to the viewport edge so the hero / statbar can be
   truly full-width, while inner content is re-constrained. */
.bleed {
  width: 100vw;
  margin-left: calc(50% - 50vw);
  margin-right: calc(50% - 50vw);
}
.bleed-inner {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding-inline: 1.5rem;
}

/* ===================== HERO ===================== */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  isolation: isolate;
  /* sit beneath the sticky navbar */
  padding-block: clamp(6rem, 14vh, 9rem) clamp(3rem, 8vh, 5rem);
}
.hero-img {
  position: absolute;
  inset: 0;
  z-index: -3;
  background:
    radial-gradient(ellipse 120% 80% at 50% 0%, rgba(60, 40, 15, 0.35), transparent 60%),
    radial-gradient(ellipse 80% 60% at 80% 20%, rgba(139, 0, 0, 0.12), transparent 55%),
    radial-gradient(ellipse 70% 50% at 15% 30%, rgba(212, 175, 55, 0.1), transparent 55%),
    linear-gradient(180deg, rgba(18, 16, 14, 1) 0%, rgba(12, 10, 9, 1) 50%, rgba(8, 8, 8, 1) 100%);
}
.hero-img-zoom { animation: ken-burns 26s ease-out infinite alternate; }
/* Dark Roman vignette + gold/blood ambient glows over the photo */
.hero-overlay {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    /* Center glow behind the text — lifts the title off the dark bg */
    radial-gradient(ellipse 60% 50% at 50% 45%, rgba(212, 175, 55, 0.08), transparent 65%),
    radial-gradient(ellipse 70% 60% at 50% 100%, rgba(10, 10, 10, 0.85), transparent 70%),
    radial-gradient(ellipse 90% 80% at 50% 0%, rgba(10, 10, 10, 0.4), transparent 65%),
    linear-gradient(180deg, rgba(12, 11, 10, 0.4) 0%, rgba(14, 13, 12, 0.35) 50%, rgba(10, 10, 10, 0.8) 100%),
    radial-gradient(ellipse 50% 40% at 85% 25%, rgba(139, 0, 0, 0.15), transparent 60%),
    radial-gradient(ellipse 50% 40% at 12% 30%, rgba(212, 175, 55, 0.1), transparent 60%);
}
/* Subtle stone-grain noise via repeating gradient */
.hero-grain {
  position: absolute;
  inset: 0;
  z-index: -2;
  opacity: 0.18;
  pointer-events: none;
  background-image:
    repeating-linear-gradient(125deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(55deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 4px);
  mix-blend-mode: overlay;
}
/* Rising embers */
.hero-embers { position: absolute; inset: 0; z-index: -1; pointer-events: none; overflow: hidden; }
.ember {
  position: absolute;
  bottom: -10px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(232,197,99,0.95), rgba(212,175,55,0.2) 60%, transparent 70%);
  filter: blur(0.4px);
  animation: ember-rise linear infinite;
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 940px;
  padding-inline: 1.5rem;
}
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.32em;
  text-transform: uppercase;
  color: var(--imperium-gold);
  padding: 0.55rem 1.1rem;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.55);
  backdrop-filter: blur(8px);
  margin-bottom: 1.75rem;
}
.hero-eyebrow::before {
  content: '';
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--imperium-gold);
  box-shadow: 0 0 10px var(--imperium-gold);
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 6vw, 4rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: 0.01em;
  margin-bottom: 1.5rem;
  /* Subtle light glow to lift text off dark bg (no dark shadow) */
  filter: drop-shadow(0 2px 12px rgba(212, 175, 55, 0.15));
}
.hero-title .line { display: block; }
.hero-sub {
  font-size: clamp(0.95rem, 1.6vw, 1.15rem);
  color: #e8e4dc;
  max-width: 580px;
  line-height: 1.65;
  margin-bottom: 2rem;
}
.hero-ctas {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 2.25rem;
}
.hero-ctas .btn { font-size: 1rem; padding: 1rem 2rem; }
.hero-live { margin-bottom: 2.75rem; }

/* Scroll cue */
.hero-scroll {
  position: absolute;
  bottom: 1.75rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  color: var(--imperium-gold);
  font-family: var(--font-display);
  font-size: 0.66rem;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  opacity: 0.75;
}
.hero-scroll-chev { font-size: 1.1rem; }

/* ===================== STATS BAR ===================== */
.statbar-wrap { margin-top: -1px; }

/* ===================== SECTION HEAD ===================== */
.section { padding-block: clamp(4rem, 9vw, 7rem); position: relative; }
.section-head {
  max-width: 680px;
  margin: 0 auto 3.5rem;
  text-align: center;
  display: block;
}
.section-title {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.5vw, 3rem);
  font-weight: 900;
  margin-bottom: 1rem;
  letter-spacing: 0.01em;
}
.section-lead { color: var(--text-muted); font-size: 1.05rem; line-height: 1.7; }

/* ===================== FEATURE GRID ===================== */
.feature-grid {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
}
.feature-card {
  position: relative;
  height: 100%;
  overflow: hidden;
  background: linear-gradient(180deg, rgba(26,25,23,0.7), rgba(18,18,18,0.6));
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.85rem;
  transition: var(--transition);
}
.feature-card::before {
  /* gold top accent */
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
  opacity: 0.5;
  transition: opacity var(--transition);
}
.feature-card::after {
  /* sheen on hover */
  content: '';
  position: absolute;
  top: 0; bottom: 0; left: 0;
  width: 40%;
  background: linear-gradient(90deg, transparent, rgba(245,225,164,0.14), transparent);
  transform: translateX(-130%) skewX(-18deg);
  pointer-events: none;
}
.feature-card:hover {
  transform: translateY(-6px);
  border-color: var(--border-strong);
  box-shadow: 0 28px 56px -22px rgba(0,0,0,0.8), 0 0 0 1px rgba(212,175,55,0.18);
}
.feature-card:hover::before { opacity: 1; }
.feature-card:hover::after { animation: sheen-sweep 0.9s var(--ease); }
.feature-icon {
  font-size: 1.5rem;
  margin-bottom: 1.1rem;
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: radial-gradient(circle at 30% 30%, rgba(212,175,55,0.18), rgba(212,175,55,0.05));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
  transition: var(--transition);
}
.feature-card:hover .feature-icon {
  transform: scale(1.06) rotate(-2deg);
  box-shadow: 0 0 24px rgba(212,175,55,0.3);
}
.feature-title {
  font-family: var(--font-display);
  font-size: 1.18rem;
  font-weight: 700;
  margin-bottom: 0.55rem;
  color: var(--imperium-gold);
}
.feature-desc { color: var(--text-muted); font-size: 0.92rem; line-height: 1.7; }

/* ===================== PROGRESSION TIMELINE ===================== */
.timeline {
  position: relative;
  max-width: 860px;
  margin: 0 auto;
  padding-left: 0;
}
.timeline-track {
  position: absolute;
  left: 18px;
  top: 8px;
  bottom: 8px;
  width: 2px;
  background: linear-gradient(180deg, transparent, var(--border-strong) 12%, var(--border-strong) 88%, transparent);
  z-index: 0;
}
.timeline-fill {
  position: absolute;
  left: 18px;
  top: 8px;
  width: 2px;
  z-index: 0;
  background: linear-gradient(180deg, var(--imperium-gold-dark), var(--imperium-gold), var(--imperium-gold-light));
  box-shadow: 0 0 12px rgba(212,175,55,0.5);
}
.timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 44px 1fr;
  gap: 1.25rem;
  align-items: flex-start;
  padding: 1.1rem 0 1.1rem 0;
  z-index: 1;
}
.timeline-node {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  margin-left: 0;
  background: var(--imperium-onyx);
  border: 2px solid var(--imperium-gold);
  box-shadow: 0 0 0 4px rgba(18,18,18,1), 0 0 18px rgba(212,175,55,0.35);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 0.95rem;
  color: var(--imperium-gold);
  flex-shrink: 0;
}
.timeline-body {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 1.1rem 1.35rem;
  backdrop-filter: blur(12px);
  transition: var(--transition);
}
.timeline-item:hover .timeline-body {
  border-color: var(--border-strong);
  transform: translateX(6px);
  box-shadow: 0 16px 36px -20px rgba(0,0,0,0.8);
}
.timeline-stage {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--imperium-gold);
  margin-bottom: 0.25rem;
}
.timeline-note { color: var(--text-muted); font-size: 0.92rem; line-height: 1.6; }

/* ===================== RANK LADDER ===================== */
.ladder {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
  gap: 0.85rem;
  max-width: 1000px;
  margin: 0 auto;
}
.ladder-rank {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 1.4rem 0.75rem 1.1rem;
  background: linear-gradient(180deg, rgba(26,25,23,0.7), rgba(18,18,18,0.55));
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  text-align: center;
  transition: var(--transition);
  overflow: hidden;
}
.ladder-rank::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--rank-color);
  opacity: 0.85;
}
.ladder-rank:hover {
  transform: translateY(-5px);
  border-color: var(--rank-color);
  box-shadow: 0 20px 40px -20px rgba(0,0,0,0.8);
}
.ladder-roman {
  font-family: var(--font-display);
  font-size: 1.7rem;
  font-weight: 800;
  color: var(--rank-color);
  line-height: 1;
  text-shadow: 0 0 16px color-mix(in srgb, var(--rank-color) 40%, transparent);
}
.ladder-mult {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.ladder-tag {
  font-size: 0.66rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-dim);
}

/* ===================== DONOR TIERS ===================== */
.tier-grid {
  display: grid;
  gap: 1.1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  align-items: stretch;
}
.tier-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.6rem 1.4rem;
  background: linear-gradient(180deg, rgba(26,25,23,0.72), rgba(18,18,18,0.6));
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  backdrop-filter: blur(14px);
  transition: var(--transition);
  overflow: hidden;
}
.tier-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: var(--tier-color);
  opacity: 0.8;
}
.tier-card:hover {
  transform: translateY(-6px);
  border-color: var(--tier-color);
  box-shadow: 0 24px 48px -22px rgba(0,0,0,0.8);
}
.tier-card.featured {
  border-color: var(--border-strong);
  box-shadow: 0 0 0 1px rgba(212,175,55,0.25), 0 20px 50px -24px rgba(212,175,55,0.4);
}
.tier-card.featured::after {
  content: 'MOST POPULAR';
  position: absolute;
  top: 0.9rem; right: -2.6rem;
  transform: rotate(45deg);
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  color: #1a1208;
  font-family: var(--font-display);
  font-size: 0.6rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  padding: 0.3rem 3rem;
}
.tier-glyph {
  font-size: 1.6rem;
  line-height: 1;
  color: var(--tier-color);
  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--tier-color) 45%, transparent));
}
.tier-name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--imperium-gold);
}
.tier-price {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 800;
  line-height: 1;
  background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold-dark));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.tier-perk { color: var(--text-muted); font-size: 0.88rem; line-height: 1.6; margin-top: auto; }
.tier-note {
  font-size: 0.74rem;
  color: var(--text-dim);
  border-top: 1px solid var(--border);
  padding-top: 0.7rem;
  margin-top: 0.4rem;
}

/* ===================== FINAL CTA ===================== */
.cta {
  position: relative;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-strong);
  overflow: hidden;
  padding: clamp(2.75rem, 7vw, 5rem);
  text-align: center;
  isolation: isolate;
}
.cta-img {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, rgba(60, 40, 15, 0.3), transparent 60%),
    linear-gradient(135deg, rgba(20, 16, 12, 1), rgba(12, 10, 9, 1));
}
.cta-overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212,175,55,0.22), transparent 60%),
    linear-gradient(135deg, rgba(139,0,0,0.18), transparent 55%),
    linear-gradient(180deg, rgba(10,10,10,0.55), rgba(10,10,10,0.85));
}
.cta-content {
  position: relative;
  z-index: 2;
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.cta-title {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 4.5vw, 3rem);
  font-weight: 900;
  margin-bottom: 1rem;
  text-shadow: 0 10px 40px rgba(0,0,0,0.6);
}
.cta-text { color: var(--imperium-marble); opacity: 0.9; margin-bottom: 2rem; line-height: 1.7; font-size: 1.05rem; }
.cta-buttons { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
.cta-buttons .btn { font-size: 1rem; padding: 1rem 2rem; }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 640px) {
  .hero-ctas { flex-direction: column; width: 100%; max-width: 320px; }
  .hero-ctas .btn { width: 100%; }
  .timeline-track, .timeline-fill { left: 18px; }
}
@media (max-width: 480px) {
  .timeline-item { grid-template-columns: 38px 1fr; gap: 0.85rem; }
  .timeline-node { width: 34px; height: 34px; font-size: 0.82rem; }
}
`;

export default function HomePage() {
  // Six ranks across the ladder for the rank showcase.
  const ladderRanks = PROGRESSION.filter((r) => [1, 3, 5, 6, 8, 10].includes(r.id));

  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* ───────────── HERO ───────────── */}
      <section className="bleed hero" aria-label="Imperium MC landing">
        <div className="hero-img hero-img-zoom" aria-hidden />
        <div className="hero-overlay" aria-hidden />
        <div className="hero-grain" aria-hidden />
        <HeroEmbers />

        <div className="hero-inner">
          <Reveal>
            <span className="hero-eyebrow">Rome-Themed OP Prison &middot; Coming 2026</span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="hero-title">
              <span className="line text-gradient-hero">Forging Empires,</span>
              <span className="line text-shimmer-gold">One Grind at a Time</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="hero-sub">
              Climb ten ranks in a Rome-themed Minecraft prison where grit outshines gold. A true
              economy, branching stories, and cosmetics that persist across every prestige.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="hero-ctas">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-glow"
              >
                Join the Legion
              </a>
              <Link href="/features" className="btn btn-outline">
                Explore Features
              </Link>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="hero-live">
              <LiveStats />
            </div>
          </Reveal>
        </div>

        <a href="#features" className="hero-scroll" aria-label="Scroll to features">
          <span>Scroll</span>
          <span className="hero-scroll-chev animate-scroll-bob" aria-hidden>&#8964;</span>
        </a>
      </section>

      {/* ───────────── STATS BAR ───────────── */}
      <div className="bleed statbar-wrap">
        <StatBar stats={STATS} />
      </div>

      {/* ───────────── FEATURES ───────────── */}
      <section id="features" className="bleed section">
        <div className="bleed-inner">
          <Reveal className="section-head">
            <span className="eyebrow">The Imperium Way</span>
            <h2 className="section-title">Where Grind Beats Gold</h2>
            <p className="section-lead">
              Eight pillars that make Imperium a different kind of prison server &mdash; one built
              for the long haul.
            </p>
          </Reveal>
          <div className="feature-grid">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 65}>
                <article className="feature-card">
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

      {/* ───────────── PROGRESSION TIMELINE ───────────── */}
      <section className="bleed section" style={{ background: 'rgba(10,10,10,0.4)' }}>
        <div className="bleed-inner">
          <Reveal className="section-head">
            <span className="eyebrow">The Journey</span>
            <h2 className="section-title">From Rank I to Rank X</h2>
            <p className="section-lead">
              One unforgettable ascent through Roman history &mdash; each milestone a new world to
              master.
            </p>
          </Reveal>
          <Reveal>
            <div className="timeline">
              <div className="timeline-track" aria-hidden />
              <div className="timeline-fill" style={{ height: '100%' }} aria-hidden />
              {JOURNEY.map((j) => (
                <div className="timeline-item" key={j.stage}>
                  <div className="timeline-node" aria-hidden>{j.rank}</div>
                  <div className="timeline-body">
                    <div className="timeline-stage">{j.stage}</div>
                    <div className="timeline-note">{j.note}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── RANK LADDER ───────────── */}
      <section className="bleed section">
        <div className="bleed-inner">
          <Reveal className="section-head">
            <span className="eyebrow">The Ladder</span>
            <h2 className="section-title">Ten Ranks, One Ascent</h2>
            <p className="section-lead">
              Every tier multiplies your power &mdash; earned by the grind, never by the gold.
            </p>
          </Reveal>
          <Reveal>
            <div className="ladder">
              {ladderRanks.map((r) => (
                <div
                  key={r.id}
                  className="ladder-rank"
                  style={{ ['--rank-color' as string]: r.color }}
                >
                  <span className="ladder-roman">{r.roman}</span>
                  <span className="ladder-mult">&times;{r.multiplier.toFixed(1)} mult</span>
                  <span className="ladder-tag">Rank {r.roman}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <Link href="/progression" className="btn btn-outline">
                View all 10 ranks
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── DONOR TIERS ───────────── */}
      <section className="bleed section" style={{ background: 'rgba(10,10,10,0.4)' }}>
        <div className="bleed-inner">
          <Reveal className="section-head">
            <span className="eyebrow">Support the Empire</span>
            <h2 className="section-title">Tiers of Patronage</h2>
            <p className="section-lead">
              Cosmetics and convenience only &mdash; never power. Every tier keeps Imperium
              free-to-play and pay-to-win-free.
            </p>
          </Reveal>
          <div className="tier-grid">
            {HOME_TIERS.map((t, i) => (
              <Reveal key={t.id} delay={i * 60}>
                <div
                  className={`tier-card${t.id === FEATURED_TIER_ID ? ' featured' : ''}`}
                  style={{ ['--tier-color' as string]: t.color }}
                >
                  <span className="tier-glyph" aria-hidden>{t.icon}</span>
                  <span className="tier-name">{t.name}</span>
                  <span className="tier-price">{`$${t.monthlyUsd}/mo`}</span>
                  <span className="tier-perk">{t.tagline}</span>
                  <span className="tier-note">Cosmetic &amp; QoL only</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={150}>
            <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
              <Link href="/store" className="btn btn-gold">
                Visit the Store
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section className="bleed section">
        <div className="bleed-inner">
          <Reveal>
            <div className="cta">
              <div className="cta-img" aria-hidden />
              <div className="cta-overlay" aria-hidden />
              <div className="cta-content">
                <span className="eyebrow">Your Empire Awaits</span>
                <h2 className="cta-title text-gradient-hero">Ready to build your legacy?</h2>
                <p className="cta-text">
                  Join a community shaping the launch &mdash; vote on cosmetics, debate strategy,
                  and choose how Rome falls.
                </p>
                <div className="cta-buttons">
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-glow"
                  >
                    Join Discord
                  </a>
                  <Link href="/store" className="btn btn-outline">
                    Visit Store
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

/** Renders N slowly-rising ember particles positioned pseudo-randomly. */
function HeroEmbers() {
  const embers = Array.from({ length: 18 }, (_, i) => {
    const left = (i * 53) % 100;
    const duration = 9 + ((i * 7) % 11);
    const delay = (i * 1.3) % 9;
    const drift = `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 8)}px`;
    const size = 2 + (i % 3);
    return { left, duration, delay, drift, size, i };
  });
  return (
    <div className="hero-embers" aria-hidden>
      {embers.map((e) => (
        <span
          key={e.i}
          className="ember"
          style={{
            left: `${e.left}%`,
            width: `${e.size}px`,
            height: `${e.size}px`,
            animationDuration: `${e.duration}s`,
            animationDelay: `${e.delay}s`,
            ['--ember-drift' as string]: e.drift,
          }}
        />
      ))}
    </div>
  );
}
