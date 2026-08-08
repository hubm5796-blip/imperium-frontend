import type { IconName } from '@/components/ui';

/**
 * Wiki article registry — single source of truth for the wiki index grid,
 * the in-article sidebar, and breadcrumbs. Add a new article here and it
 * shows up everywhere automatically.
 */
export interface WikiArticleMeta {
  /** Route segment under /wiki, e.g. 'mining'. The index is '' (root). */
  slug: string;
  /** Card / sidebar display title. */
  title: string;
  /** Short, punchy description shown on the card and used for SEO. */
  blurb: string;
  /** Lucide icon key from the design-system Icon map. */
  icon: IconName;
  /** Accent colour used for the card border / icon chip on the index grid. */
  accent: string;
  /** Marketing-style category label for grouping on the index page. */
  category: 'Getting Started' | 'Progression' | 'Economy' | 'Combat' | 'Community' | 'Reference';
  /** Page <title> text (without the " | Imperium MC" suffix Next adds). */
  pageTitle: string;
  /** Page meta description for SEO. */
  description: string;
}

export const WIKI_ARTICLES: WikiArticleMeta[] = [
  {
    slug: 'mining',
    title: 'Mining',
    blurb: 'Break blocks, fill your Sarcina, and earn Denarius. The heart of the empire.',
    icon: 'pickaxe',
    accent: '#d7a878',
    category: 'Getting Started',
    pageTitle: 'Mining — Pickaxes, Sarcina & Streaks',
    description:
      'How mining works in Imperium: your prison pickaxe, the Sarcina backpack, block values, selling with /sellall, mining streaks, and active abilities like Super Breaker and Mass Detonate.',
  },
  {
    slug: 'enchants',
    title: 'Enchants',
    blurb: '252 Roman-themed enchantments across 22 categories that turn your pickaxe into a money-printing machine.',
    icon: 'sparkles',
    accent: '#9b59b6',
    category: 'Progression',
    pageTitle: 'Enchants — Roman Pickaxe Powers',
    description:
      'Imperium enchants explained: enchant slots, categories, rarities, early-game buys like Denarius Boost, active abilities, enchant books, and tips for building your pickaxe.',
  },
  {
    slug: 'ranks',
    title: 'Ranks & Prestige',
    blurb: 'Climb the cursus honorum from Proletarius to Summus Deus across 100 ranks and 25 prestiges.',
    icon: 'crown',
    accent: '#d4af37',
    category: 'Progression',
    pageTitle: 'Ranks & Prestige — The Cursus Honorum',
    description:
      'The 100 Imperium ranks and 25 prestige levels: how to rank up with Denarius, what each rank gives you, prestige multipliers, titles, rewards, and /rankskip with Aureus.',
  },
  {
    slug: 'economy',
    title: 'Economy',
    blurb: 'Four currencies — Denarius, Auctoritas, Civitas, Aureus — plus the bank, trades, and taxes.',
    icon: 'coins',
    accent: '#c9a227',
    category: 'Economy',
    pageTitle: 'Economy — The Four Currencies',
    description:
      'The Imperium economy: Denarius (money), Auctoritas (tokens), Civitas (legion beacons), and Aureus (premium). How to earn, banknotes, /bank, /pay, and the wealth tax.',
  },
  {
    slug: 'crates',
    title: 'Crates',
    blurb: 'Open mystery chests for money, tokens, free ranks, and exclusive cosmetics.',
    icon: 'package',
    accent: '#e0533a',
    category: 'Economy',
    pageTitle: 'Crates — Keys, Tiers & the Pity System',
    description:
      'Imperium crates: seven tiers from Common to Godly, how to get keys, the 50-open pity system, bulk opening, rerolling, and physical LootBoxes.',
  },
  {
    slug: 'pvp',
    title: 'PvP',
    blurb: 'Risk it all in the PVP Mine for the richest ores, killstreaks, and bounties.',
    icon: 'swords',
    accent: '#8b0000',
    category: 'Combat',
    pageTitle: 'PvP — The PVP Mine, Bounties & Combat Styles',
    description:
      'PvP in Imperium: the high-risk PVP Mine, combat tagging, kill rewards, bounties, killstreaks, the 1.8 vs 1.9 combat toggle, and safe zones.',
  },
  {
    slug: 'legions',
    title: 'Legions',
    blurb: 'Join or found a guild for permanent boosters, a shared vault, and weekly Aureus payouts.',
    icon: 'shield',
    accent: '#3e7cb1',
    category: 'Community',
    pageTitle: 'Legions — Guilds, Upgrades & Weekly Aureus',
    description:
      'Legions are Imperium guilds: how to create or join one, the five member ranks, Civitas-funded upgrades, allies and enemies, territory capture, and weekly Aureus payouts.',
  },
  {
    slug: 'voting',
    title: 'Voting',
    blurb: 'Free daily rewards — Denarius, tokens, crate keys, and Aureus for the top voters.',
    icon: 'gift',
    accent: '#2ecc71',
    category: 'Economy',
    pageTitle: 'Voting — Free Rewards, Milestones & Vote Top',
    description:
      'Voting in Imperium: how to vote, per-vote rewards, monthly milestones, Vote Top Aureus prizes, and Vote Parties. The best free way to get keys and premium currency.',
  },
  {
    slug: 'cosmetics',
    title: 'Cosmetics',
    blurb: 'Trails, tags, capes, pets, and pickaxe skins — all purely visual, all yours to mix and match.',
    icon: 'palette',
    accent: '#e8c563',
    category: 'Community',
    pageTitle: 'Cosmetics — Trails, Tags, Capes & Pets',
    description:
      'Imperium cosmetics: trails, hats, kill effects, mine effects, pickaxe skins, tags, capes, pets, and how to get and equip them. Every cosmetic is purely visual.',
  },
  {
    slug: 'bedrock',
    title: 'Bedrock Guide',
    blurb: 'Play from any phone, console, or Windows 10/11 device via Geyser — no extra software.',
    icon: 'map',
    accent: '#3e7cb1',
    category: 'Getting Started',
    pageTitle: 'Bedrock Guide — Phones, Consoles & Windows',
    description:
      'How to join Imperium from Minecraft Bedrock (phones, Xbox, PlayStation, Switch, Windows 10/11) via Geyser, plus controls, form-based menus, and performance tips.',
  },
  {
    slug: 'commands',
    title: 'Commands',
    blurb: 'Every player-facing command, grouped by category — the full in-game reference.',
    icon: 'scroll',
    accent: '#b8b2a5',
    category: 'Reference',
    pageTitle: 'Commands Reference',
    description:
      'Every player-facing command on Imperium, grouped by category: getting started, mining, enchants, ranks, economy, crates, PvP, voting, legions, cosmetics, and more.',
  },
  {
    slug: 'pickaxe',
    title: 'Pickaxe Guide',
    blurb: 'Your soulbound prison pickaxe: how to get one, level it, read every stat, and the /pickaxe menu.',
    icon: 'pickaxe',
    accent: '#d7a878',
    category: 'Getting Started',
    pageTitle: 'Pickaxe Guide — Stats, Levels & Upgrades',
    description:
      'The Imperium prison pickaxe: how to reclaim a lost pickaxe, pickaxe levels and XP, every stat on the /pickaxe panel, durability and soulbinding, and how enchants plug into it.',
  },
  {
    slug: 'prestige',
    title: 'Prestige',
    blurb: 'Reset Rank 100 for permanent multipliers, titles, and the long climb to Summus Deus.',
    icon: 'star',
    accent: '#d4af37',
    category: 'Progression',
    pageTitle: 'Prestige — Reset for Permanent Power',
    description:
      'The Imperium prestige system: requirements to prestige, the 25 prestige levels, sell/token/mining/XP multipliers, extra enchant slots, prestige titles, milestone rewards, and whether to prestige or /rankskip.',
  },
  {
    slug: 'auction-house',
    title: 'Auction House',
    blurb: 'List items for sale to the whole server, browse listings, buy, and claim your earnings.',
    icon: 'store',
    accent: '#c9a227',
    category: 'Economy',
    pageTitle: 'Auction House — List, Buy & Claim',
    description:
      'The Imperium Auction House (/ah): how to list an item, set a price, duration, listing fees, browse and buy listings, claim expired or sold items, and the /ah command family.',
  },
  {
    slug: 'trading',
    title: 'Player Trading',
    blurb: 'Safe face-to-face trades with a confirmation window — items, money, and tokens, no scams.',
    icon: 'handshake',
    accent: '#3e7cb1',
    category: 'Economy',
    pageTitle: 'Player Trading — Safe Two-Window Trades',
    description:
      'Player-to-player trading on Imperium: how to start a trade with /trade, the secure two-confirmation window, what you can trade, trading etiquette, and how to avoid scams.',
  },
  {
    slug: 'daily-rewards',
    title: 'Daily Rewards',
    blurb: 'Claim Denarius, tokens, keys, and Aureus every day, week, and month — plus playtime perks.',
    icon: 'gift',
    accent: '#2ecc71',
    category: 'Economy',
    pageTitle: 'Daily Rewards — Daily, Weekly, Monthly & Loyalty',
    description:
      'Imperium reward systems: /daily, /weekly, /monthly claim streaks, the /rewards menu, loyalty/playtime rewards, and how to never miss a free payout.',
  },
  {
    slug: 'boosters',
    title: 'Boosters',
    blurb: 'Stack temporary multipliers on money, tokens, and XP — personal and server-wide.',
    icon: 'trending-up',
    accent: '#e8c563',
    category: 'Economy',
    pageTitle: 'Boosters — Personal & Server Multipliers',
    description:
      'Boosters in Imperium: personal vs server-wide boosters, money/token/XP/Civitas multipliers, stacking rules, durations, how to get them, and the /boosts panel.',
  },
  {
    slug: 'casino',
    title: 'Casino',
    blurb: 'Wager Denarius on coinflip, crash, and roulette — double your money or lose it all.',
    icon: 'coins',
    accent: '#e0533a',
    category: 'Economy',
    pageTitle: 'Casino — Coinflip, Crash & Roulette',
    description:
      'The Imperium casino: how to gamble Denarius on /coinflip, /crash, and /roulette, house edges, win odds, the gambit of streaks, and how to play responsibly.',
  },
  {
    slug: 'island-cells',
    title: 'Player Cells',
    blurb: 'Rent a private plot to build, store gear, and afk in peace — your own Roman villa.',
    icon: 'landmark',
    accent: '#3e7cb1',
    category: 'Community',
    pageTitle: 'Player Cells — Rent, Build & Store',
    description:
      'Imperium player cells: how to rent a cell, monthly rent, the cell menu, storage chests, building rules, cell warps, and what happens when rent expires.',
  },
  {
    slug: 'pvp-mine',
    title: 'PvP Mine',
    blurb: 'The richest ores in the empire, locked behind a free-for-all where anyone can kill you.',
    icon: 'swords',
    accent: '#8b0000',
    category: 'Combat',
    pageTitle: 'PvP Mine — Risk, Reward & Combat',
    description:
      'The Imperium PVP Mine: how to enter, block values, combat tagging, kill and bounty rewards, killstreaks, the 1.8 vs 1.9 combat toggle, and survival tips.',
  },
  {
    slug: 'frequently-asked',
    title: 'FAQ',
    blurb: 'The questions every new citizen asks, answered — pickaxes, ranks, money, and more.',
    icon: 'help',
    accent: '#b8b2a5',
    category: 'Reference',
    pageTitle: 'FAQ — Frequently Asked Questions',
    description:
      'The Imperium FAQ: answers to common questions about joining, pickaxes, ranking up, the four currencies, prestiges, legions, trading, crates, and where to get help.',
  },
];

/** Quick lookup of slug -> article metadata. */
export const WIKI_BY_SLUG = Object.fromEntries(
  WIKI_ARTICLES.map((a) => [a.slug, a]),
) as Record<string, WikiArticleMeta>;

/** Articles grouped by category, preserving order, for the index page sections. */
export const WIKI_BY_CATEGORY: { name: WikiArticleMeta['category']; articles: WikiArticleMeta[] }[] = [
  { name: 'Getting Started', articles: [] },
  { name: 'Progression', articles: [] },
  { name: 'Economy', articles: [] },
  { name: 'Combat', articles: [] },
  { name: 'Community', articles: [] },
  { name: 'Reference', articles: [] },
];
WIKI_ARTICLES.forEach((a) => {
  const group = WIKI_BY_CATEGORY.find((g) => g.name === a.category);
  if (group) group.articles.push(a);
});
