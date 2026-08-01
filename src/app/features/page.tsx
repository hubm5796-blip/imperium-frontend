import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Features — The Full Arsenal of ImperiumMC',
  description:
    'Explore every system in ImperiumMC: 100 handcrafted mines, 126 enchantments, crystal socketing & fusing, set bonuses, 22 pets, 23 crystals, 7 crates, 12 dungeons, 8 bosses, parkour, professions, factions, ELO PvP, CTF, endless waves, gadgets, abilities, banking, trading, voting, contracts, 50 story chapters, 50 NPCs, 10 festivals, and 45-language auto-translating chat.',
  alternates: { canonical: '/features' },
};

interface FeatureCard {
  icon: IconName;
  title: string;
  desc: string;
  stat?: string;
  statLabel?: string;
}

interface Category {
  id: string;
  icon: IconName;
  title: string;
  blurb: string;
  accent: string;
  features: FeatureCard[];
}

const CATEGORIES: Category[] = [
  {
    id: 'mining',
    icon: 'pickaxe',
    title: 'Mining & Enchantments',
    blurb:
      'The bedrock of the empire. A hundred hand-tuned mines and a deep enchanting system built for theory-crafters.',
    accent: '#d7a878',
    features: [
      {
        icon: 'pickaxe',
        title: '100 Handcrafted Mines',
        desc: 'No procedural filler. Every one of the hundred mines is individually themed — from the marble quarries of Luni to the obsidian rifts of Etna — with bespoke spawners, layouts, and loot.',
        stat: '100',
        statLabel: 'Mines',
      },
      {
        icon: 'sparkles',
        title: '126 Custom Enchantments',
        desc: 'Roman-themed enchants with real gameplay impact: Vulcan\'s Forge, Mars\' Fury, Minerva\'s Wit. 126 of them, none for sale — all earned, fused, and socketed.',
        stat: '126',
        statLabel: 'Enchants',
      },
      {
        icon: 'star',
        title: 'Crystal Socketing',
        desc: 'Socket crystals into your gear to bend its power. Mix and match 23 distinct crystals across weapon, armor, and tool sockets for builds that feel uniquely yours.',
        stat: '23',
        statLabel: 'Crystals',
      },
      {
        icon: 'sparkles',
        title: 'Enchant Fusing',
        desc: 'Fuse duplicates to push an enchant toward its cap. A risk-and-reward forge where higher tiers demand rarer reagents — the heart of late-game itemization.',
      },
      {
        icon: 'shield',
        title: 'Set Bonuses',
        desc: 'Complete themed gear sets to unlock powerful synergies. The Legionnaire\'s Set, the Praetorian Regalia, and more reward commitment to a build.',
      },
    ],
  },
  {
    id: 'combat',
    icon: 'swords',
    title: 'Combat & PvE',
    blurb:
      'Skill decides victory. From ranked arena duels to a dozen hand-built dungeons, every fight rewards reflex and build-craft.',
    accent: '#e0533a',
    features: [
      {
        icon: 'swords',
        title: 'ELO-Ranked PvP',
        desc: 'A true rating system tracks every duel. Climb the ELO ladder, defend your standing, and earn seasonal gladiator rewards based on skill — never on store-bought gear.',
        stat: 'ELO',
        statLabel: 'Rated',
      },
      {
        icon: 'trophy',
        title: 'Capture the Flag',
        desc: 'Legion-scale CTF battles pit factions against one another. Coordinate pushes, defend your standard, and break enemy lines for civic glory.',
      },
      {
        icon: 'skull',
        title: 'Endless Waves',
        desc: 'Hold the line against escalating waves of Roman-reshaped mobs. How far can your build push before the horge overwhelms you? Leaderboards track the legends.',
      },
      {
        icon: 'map',
        title: '12 Dungeons & 8 Bosses',
        desc: 'A dozen narrative dungeons, each capped by one of eight hand-tuned bosses with multi-phase fights, mechanics, and rare drop tables.',
        stat: '12',
        statLabel: 'Dungeons',
      },
    ],
  },
  {
    id: 'social',
    icon: 'users',
    title: 'Social & Story',
    blurb:
      'A living Rome populated by fifty named characters, four rival factions, and a fifty-chapter branching epic.',
    accent: '#3f74c4',
    features: [
      {
        icon: 'users',
        title: 'Four Factions',
        desc: 'Swear allegiance to one of four rival factions. Each shapes your story, your cosmetics, your alliances — and the fate of Rome itself.',
        stat: '4',
        statLabel: 'Factions',
      },
      {
        icon: 'scroll',
        title: '50 Story Chapters',
        desc: 'A branching fifty-chapter epic with multiple endings. Your decisions lock and unlock content, rewrite faction balance, and reward unique cosmetics.',
        stat: '50',
        statLabel: 'Chapters',
      },
      {
        icon: 'landmark',
        title: '50 Named NPCs',
        desc: 'Fifty hand-written characters — senators, legionaries, merchants, and schemers — each with dialogue, schedules, and quests woven through the world.',
        stat: '50',
        statLabel: 'NPCs',
      },
      {
        icon: 'gift',
        title: '10 Seasonal Festivals',
        desc: 'Ten rotating festivals — Saturnalia, Lemuria, Lupercalia, and more — each retheming the capital with events, cosmetics, and limited rewards.',
        stat: '10',
        statLabel: 'Festivals',
      },
    ],
  },
  {
    id: 'economy',
    icon: 'scale',
    title: 'Economy & Trade',
    blurb:
      'Four currencies, a player-run exchange, and contracts that turn every player into a potential merchant prince.',
    accent: '#d4af37',
    features: [
      {
        icon: 'coins',
        title: 'Four Imperial Currencies',
        desc: 'Denarius for daily trade, Auctoritas for cosmetics, Civitas for civic might, and Aureus for crate keys. Each currency has a distinct role — no bloat, just depth.',
        stat: '4',
        statLabel: 'Currencies',
      },
      {
        icon: 'trending-up',
        title: 'Trade Exchange',
        desc: 'A living player-run exchange where supply and demand set every price. List, bid, corner markets, and build a merchant empire from nothing.',
      },
      {
        icon: 'landmark',
        title: 'Banking',
        desc: 'Secure your wealth in the Imperial Bank. Deposit, withdraw, and protect your fortune from the chaos of the arena and the wild.',
      },
      {
        icon: 'handshake',
        title: 'Voting & Contracts',
        desc: 'Vote daily for the realm and earn contracts — repeatable objectives that pay out in every currency. The reliable backbone of the free-to-play grind.',
      },
    ],
  },
  {
    id: 'cosmetics',
    icon: 'sparkles',
    title: 'Cosmetics & Collectibles',
    blurb:
      'A trophy case that endures forever. Pets, crates, gadgets, and cosmetics earned through play — never swiped.',
    accent: '#b06bd6',
    features: [
      {
        icon: 'gift',
        title: '22 Pets',
        desc: 'Twenty-two collectible companions — from the loyal Lupa to the divine Aquila — each with passive perks and a permanent place at your side.',
        stat: '22',
        statLabel: 'Pets',
      },
      {
        icon: 'package',
        title: '7 Crates',
        desc: 'Seven crate tiers, from the Plebeian\'s Chest to the Divine Chest of the Pantheon. Each opens with a unique animation and a weighted reward table.',
        stat: '7',
        statLabel: 'Crates',
      },
      {
        icon: 'palette',
        title: 'Gadgets',
        desc: 'Cosmetic toys and gizmos — fireworks, paintball launchers, disco balls — pure fun with zero combat impact. Earn them, never buy power.',
      },
      {
        icon: 'zap',
        title: 'Abilities',
        desc: 'Visual flair and traversal toys: double-jumps, particle bursts, mounts. Expressive and ephemeral, balanced so they never decide a fight.',
      },
    ],
  },
  {
    id: 'content',
    icon: 'map',
    title: 'Content & Accessibility',
    blurb:
      'Parkour, professions, and a server that speaks forty-five languages — a Rome built for every player on earth.',
    accent: '#17b978',
    features: [
      {
        icon: 'crosshair',
        title: 'Parkour Courses',
        desc: 'Hand-built parkour challenges threaded through the capital, each with timed leaderboards and cosmetic rewards for the fleet of foot.',
      },
      {
        icon: 'hammer',
        title: 'Professions',
        desc: 'Level crafting, smithing, and gathering professions alongside your rank. A second progression axis for players who’d rather build than brawl.',
      },
      {
        icon: 'message',
        title: '45-Language Auto-Translation',
        desc: 'Type in your language, read it in theirs. Real-time chat translation across forty-five languages dissolves the barrier between every player on the server.',
        stat: '45',
        statLabel: 'Languages',
      },
      {
        icon: 'sparkles',
        title: 'Holograms & World Flavor',
        desc: 'Floating holographic leaderboards, scoreboards, and lore markers throughout the capital — a world that always feels alive and legible.',
      },
    ],
  },
];

const HEADLINE_STATS: { stat: string; label: string }[] = [
  { stat: '100', label: 'Mines' },
  { stat: '126', label: 'Enchantments' },
  { stat: '23', label: 'Crystals' },
  { stat: '22', label: 'Pets' },
  { stat: '7', label: 'Crates' },
  { stat: '12', label: 'Dungeons' },
  { stat: '50', label: 'Story Chapters' },
  { stat: '45', label: 'Languages' },
];

export default function FeaturesPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={`
        .fx-page { display: flex; flex-direction: column; gap: clamp(3rem, 7vw, 5.5rem); }

        /* ---- Hero ---- */
        .fx-hero { position: relative; text-align: center; padding-block: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 3vw, 2rem); }
        .fx-hero-inner { position: relative; max-width: 820px; margin: 0 auto; }
        .fx-title { font-size: clamp(2.4rem, 7vw, 4.25rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.25rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
        .fx-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; max-width: 640px; margin: 0 auto; }

        /* ---- Headline stat strip ---- */
        .fx-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
        .fx-stat { text-align: center; padding: 1.5rem 1rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); transition: var(--transition); position: relative; overflow: hidden; }
        .fx-stat::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); opacity: .6; }
        .fx-stat:hover { border-color: var(--border-strong); transform: translateY(-4px); box-shadow: 0 16px 36px -18px rgba(212,175,55,.4); }
        .fx-stat-num { font-family: var(--font-display); font-size: clamp(1.75rem, 3.5vw, 2.5rem); font-weight: 900; background: linear-gradient(135deg,#f5e1a4,var(--imperium-gold)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1; }
        .fx-stat-lbl { margin-top: .4rem; font-size: .72rem; text-transform: uppercase; letter-spacing: .1em; color: var(--text-muted); }

        /* ---- Category section ---- */
        .fx-category { display: grid; gap: 1.5rem; }
        .fx-cat-head { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; }
        .fx-cat-icon { width: 64px; height: 64px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-md); border: 1px solid var(--border); background: color-mix(in srgb, var(--cat-accent) 12%, transparent); color: var(--cat-accent); position: relative; }
        .fx-cat-icon::after { content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: linear-gradient(135deg, var(--cat-accent), transparent 70%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; opacity: .5; }
        .fx-cat-meta { flex: 1; min-width: 240px; }
        .fx-cat-eyebrow { font-family: var(--font-display); font-size: .72rem; font-weight: 600; letter-spacing: .25em; text-transform: uppercase; color: var(--cat-accent); display: block; margin-bottom: .35rem; }
        .fx-cat-title { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 800; }
        .fx-cat-blurb { color: var(--text-muted); font-size: 1rem; line-height: 1.7; max-width: 640px; margin-top: .35rem; }

        /* ---- Feature cards grid (gold-accented, hover glow) ---- */
        .fx-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
        .fx-card { height: 100%; display: flex; flex-direction: column; padding: 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: transform var(--transition), border-color var(--transition), box-shadow var(--transition); }
        /* gold top accent */
        .fx-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--cat-accent), transparent); opacity: .55; transition: opacity var(--transition); }
        /* hover glow */
        .fx-card:hover { transform: translateY(-6px); border-color: color-mix(in srgb, var(--cat-accent) 55%, var(--border)); box-shadow: 0 24px 56px -20px color-mix(in srgb, var(--cat-accent) 45%, transparent), 0 0 0 1px color-mix(in srgb, var(--cat-accent) 20%, transparent); }
        .fx-card:hover::before { opacity: 1; }
        .fx-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; }
        .fx-card-icon { width: 48px; height: 48px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--cat-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--cat-accent) 30%, transparent); color: var(--cat-accent); }
        .fx-card-stat { text-align: right; flex-shrink: 0; }
        .fx-card-stat-num { font-family: var(--font-display); font-size: 1.65rem; font-weight: 800; color: var(--cat-accent); line-height: 1; }
        .fx-card-stat-lbl { font-size: .68rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-dim); }
        .fx-card-title { font-size: 1.15rem; font-weight: 700; margin-bottom: .6rem; }
        .fx-card-desc { color: var(--text-muted); font-size: .92rem; line-height: 1.7; }

        /* ---- CTA ---- */
        .fx-cta { position: relative; border-radius: var(--radius-xl); border: 1px solid var(--border-strong); overflow: hidden; padding: clamp(2.5rem, 6vw, 4rem); text-align: center; }
        .fx-cta-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212,175,55,.18), transparent 60%), linear-gradient(135deg, rgba(139,0,0,.12), transparent 50%); }
        .fx-cta-inner { position: relative; z-index: 2; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: .85rem; }
        .fx-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
        .fx-cta p { color: var(--text); opacity: .88; line-height: 1.7; }
        .fx-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: .75rem; }

        @media (max-width: 720px) { .fx-stats { grid-template-columns: repeat(2, 1fr); } }
      `} />

      <div className="fx-page">
        {/* HERO */}
        <section className="fx-hero">
          <div className="fx-hero-inner">
            <Reveal>
              <span className="eyebrow">The Full Arsenal</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="fx-title">
                Everything the <span className="text-gradient-gold">empire</span> has to offer
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="fx-lead">
                Over a hundred mines, a hundred-plus enchantments, a dozen dungeons, a fifty-chapter
                story, and forty-five languages of chat. This is the complete feature ledger of
                ImperiumMC — and it is all earned, never bought.
              </p>
            </Reveal>
          </div>
        </section>

        {/* HEADLINE STATS */}
        <Reveal>
          <section className="fx-stats">
            {HEADLINE_STATS.map((s, i) => (
              <Reveal key={s.label} delay={(i % 4) * 60} className="fx-stat">
                <div className="fx-stat-num">{s.stat}</div>
                <div className="fx-stat-lbl">{s.label}</div>
              </Reveal>
            ))}
          </section>
        </Reveal>

        {/* CATEGORIES */}
        {CATEGORIES.map((cat, ci) => (
          <section key={cat.id} id={cat.id} className="fx-category" style={{ ['--cat-accent' as string]: cat.accent } as React.CSSProperties}>
            <Reveal>
              <header className="fx-cat-head">
                <div className="fx-cat-icon" aria-hidden>
                  <Icon name={cat.icon} size={30} />
                </div>
                <div className="fx-cat-meta">
                  <span className="fx-cat-eyebrow">Category {String(ci + 1).padStart(2, '0')}</span>
                  <h2 className="fx-cat-title">{cat.title}</h2>
                  <p className="fx-cat-blurb">{cat.blurb}</p>
                </div>
              </header>
            </Reveal>
            <div className="fx-grid">
              {cat.features.map((f, fi) => (
                <Reveal key={f.title} delay={(fi % 3) * 70}>
                  <article className="fx-card">
                    <div className="fx-card-top">
                      <div className="fx-card-icon" aria-hidden>
                        <Icon name={f.icon} size={22} />
                      </div>
                      {f.stat ? (
                        <div className="fx-card-stat">
                          <div className="fx-card-stat-num">{f.stat}</div>
                          {f.statLabel ? <div className="fx-card-stat-lbl">{f.statLabel}</div> : null}
                        </div>
                      ) : null}
                    </div>
                    <h3 className="fx-card-title">{f.title}</h3>
                    <p className="fx-card-desc">{f.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        {/* CTA */}
        <Reveal>
          <section className="fx-cta">
            <div className="fx-cta-bg" aria-hidden />
            <div className="fx-cta-inner">
              <span className="eyebrow">Your Empire Awaits</span>
              <h2>See it all in the beta</h2>
              <p>
                Every system above is live and being tuned with player feedback ahead of launch. Join
                the legion and help shape how Rome is built.
              </p>
              <div className="fx-cta-actions">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Join the Legion
                </a>
                <Link href="/progression" className="btn btn-outline">
                  See the Ranks
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
