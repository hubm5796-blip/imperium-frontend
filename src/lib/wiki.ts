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
    slug: 'drop-parties',
    title: 'Drop Parties',
    blurb: 'When an admin opens the sky, currency, blocks, and crate keys rain down at spawn.',
    icon: 'gift',
    accent: '#e0533a',
    category: 'Community',
    pageTitle: 'Drop Parties — Rain of Loot at Spawn',
    description:
      'Imperium drop parties: how they trigger, the three drop categories (currency, blocks, crate keys), drop cadence, key-claim cooldowns, and how to grab the most loot.',
  },
  {
    slug: 'envoy',
    title: 'Envoy Airdrops',
    blurb: 'Glowing supply crates fall on a timer — race the server to claim one per wave.',
    icon: 'package',
    accent: '#3e7cb1',
    category: 'Community',
    pageTitle: 'Envoy Airdrops — Crates, Waves & Rewards',
    description:
      'Imperium envoy airdrops: how often waves spawn, where crates fall, the one-claim-per-wave rule, Denarius + Auctoritas rewards, despawn timers, and how to claim.',
  },
  {
    slug: 'festivals',
    title: 'Festivals & Events',
    blurb: 'Date-driven Roman festivals, scheduled holiday events, and the season system — global multipliers and rewards.',
    icon: 'star',
    accent: '#e8c563',
    category: 'Community',
    pageTitle: 'Festivals & Events — Seasons, Holidays & Multipliers',
    description:
      'Imperium festivals: passive date-range multipliers, scheduled holiday events (bosses, double drops, sales, tournaments), seasons, badges, and the tax vault payout.',
  },
  {
    slug: 'contraband',
    title: 'Contraband',
    blurb: 'Buy Garum, Wine, and Silk low at spawn and sell high at the mines — watch for the Aedile.',
    icon: 'coins',
    accent: '#9b59b6',
    category: 'Economy',
    pageTitle: 'Contraband — The Roman Trade Goods Market',
    description:
      'Imperium contraband: the five trade goods, fluctuating buy/sell prices, the 10% Aedile inspection risk, how to profit, and the /contraband command family.',
  },
  {
    slug: 'professions',
    title: 'Professions',
    blurb: 'Level all six crafting trades from 1 to 100 — blacksmith, armorer, alchemist, enchanter, jewelcrafter, cook.',
    icon: 'hammer',
    accent: '#d7a878',
    category: 'Progression',
    pageTitle: 'Professions — Six Crafting Trades & Recipes',
    description:
      'Imperium professions: the six levelable crafts, how XP works, recipes that unlock by level, what each trade produces, and the /profession command family.',
  },
  {
    slug: 'parkour',
    title: 'Parkour',
    blurb: 'Race obstacle courses with checkpoints, kill floors, and timed leaderboard records.',
    icon: 'zap',
    accent: '#2ecc71',
    category: 'Community',
    pageTitle: 'Parkour — Courses, Checkpoints & Records',
    description:
      'Imperium parkour: how to join a course, checkpoints and the kill floor, completion rewards (Denarius, Auctoritas, Civitas), cooldowns, best-time leaderboards, and commands.',
  },
  {
    slug: 'tags',
    title: 'Tags',
    blurb: 'Roman chat prefixes earned through play — equip one to show off your standing.',
    icon: 'tag',
    accent: '#d4af37',
    category: 'Community',
    pageTitle: 'Tags — Chat Prefixes & Rarities',
    description:
      'Imperium tags: how to unlock them, the eleven rarity tiers, the /tags GUI, equip and clear commands, the permission system, and tips for collectors.',
  },
  {
    slug: 'referrals',
    title: 'Referrals',
    blurb: 'Share your permanent /ref code — you and every friend who reaches Rank V both get paid.',
    icon: 'users',
    accent: '#2ecc71',
    category: 'Community',
    pageTitle: 'Referrals — Invite Friends, Get Paid',
    description:
      'Imperium referrals: how to get your /ref code, redeeming a friend\'s code, the Rank V completion bonus, custom codes for Patrician+, and the /ref command family.',
  },
  {
    slug: 'skills',
    title: 'Skill Tree',
    blurb: 'Spend skill points from ranks and prestiges across three Roman perk branches — Virtus, Mercatura, Divinitas.',
    icon: 'zap',
    accent: '#9b59b6',
    category: 'Progression',
    pageTitle: 'Skill Tree — The Arbor Peritiarum',
    description:
      'The Imperium skill tree (Arbor Peritiarum): three Roman branches — Virtus (combat), Mercatura (commerce), Divinitas (divine) — 45 perks, skill points from ranks and prestiges, and how to unlock permanent bonuses.',
  },
  {
    slug: 'pets',
    title: 'Pets',
    blurb: 'Companions that follow you and grant real bonuses — money, tokens, Civitas, crate luck, and more.',
    icon: 'sparkles',
    accent: '#2ecc71',
    category: 'Progression',
    pageTitle: 'Pets — Companions, Effects & Leveling',
    description:
      'Imperium pets: 50+ companions across six rarities, every effect type from money percent to crate luck, how to get pets, leveling to 10 for +25% per level, the /pet menu, and tips for picking the right pet.',
  },
  {
    slug: 'bounties',
    title: 'Bounties & Contracts',
    blurb: 'Put Denarius on a rival\'s head, or post jobs the whole server can take for a fee.',
    icon: 'swords',
    accent: '#8b0000',
    category: 'Combat',
    pageTitle: 'Bounties & Contracts — Money on Heads & Posted Jobs',
    description:
      'Imperium bounties and contracts: place money bounties claimed by PvP kills, post player jobs (mine, break, earn, kill) with escrowed Denarius rewards, claim contracts, and the 5% platform fee.',
  },
  {
    slug: 'gems',
    title: 'Gemmae',
    blurb: 'Crystals across seven categories and six rarities that boost mining, enchants, progression, and more.',
    icon: 'star',
    accent: '#9b59b6',
    category: 'Progression',
    pageTitle: 'Gemmae — Crystals, Categories & Rarities',
    description:
      'Imperium gemmae (crystals): seven categories (Economy, Mining, Enchant, Progression, Beacon, Utility, Event), six rarities from Common to Mythic, equippable vs consumable, /gemma commands, and every bonus type.',
  },
  {
    slug: 'colosseum',
    title: 'Colosseum',
    blurb: 'Four-mode PvP arena — duels, legion fights, admin events, and bracket tournaments — with pari-mutuel betting.',
    icon: 'swords',
    accent: '#e0533a',
    category: 'Combat',
    pageTitle: 'Colosseum — Duels, Brackets & Betting',
    description:
      'The Imperium Colosseum: four match modes (duel, legion, event, bracket), the gladiator kit, pari-mutuel betting on Auctoritas and Civitas, bracket tournaments up to 64 slots, admin events, and spectating.',
  },
  {
    slug: 'story',
    title: 'Story',
    blurb: 'A 50-chapter saga from dockside prisoner to the eternal god Summus Deus, with 50 named NPCs.',
    icon: 'scroll',
    accent: '#d4af37',
    category: 'Progression',
    pageTitle: 'Story — 50 Chapters & 50 NPCs',
    description:
      'The Imperium story engine: 50 chapters across six arcs, three objective types (block break, rank, item collect), currency rewards, the 50 named NPCs, chapter dialogue, and the climb to Summus Deus.',
  },
  {
    slug: 'mail',
    title: 'Mail',
    blurb: 'Send offline messages to other players — they see your mail the moment they next log in.',
    icon: 'mail',
    accent: '#3e7cb1',
    category: 'Community',
    pageTitle: 'Mail — Offline Player Messaging',
    description:
      'The Imperium mail system: /mail send, read, and clear, how unread mail surfaces on join, the 250-character limit, plain-text-only storage, pagination, and when to use mail versus chat.',
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    blurb: 'Colorblind mode, reduced motion, and large chat text — plus name and chat color commands.',
    icon: 'help',
    accent: '#2ecc71',
    category: 'Reference',
    pageTitle: 'Accessibility — Toggles & Color Commands',
    description:
      'Imperium accessibility: the three per-player toggles (colorblind mode, reduced motion, large chat text), /accessibility commands, and the /namecolor and /chatcolor personalization system.',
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
  {
    slug: 'mastery',
    title: 'Mastery',
    blurb: 'Fifteen long-game ladders, each with five tiers and a Grandmaster broadcast — plus permanent passive bonuses.',
    icon: 'trophy',
    accent: '#d4af37',
    category: 'Progression',
    pageTitle: 'Mastery — Tiers, Grandmaster & Passive Bonuses',
    description:
      'Imperium mastery: fifteen categories (Mining, Economy, Enchanting, Prestige, and more), five tiers from Apprentice to Grandmaster, automatic payouts, permanent passive bonuses, the /mastery board, and the enchant Category Mastery rewards.',
  },
  {
    slug: 'marriage',
    title: 'Marriage',
    blurb: 'Marry another citizen for a mining fortune bonus, /marry home, /marry heal, and private spouse chat.',
    icon: 'handshake',
    accent: '#9b59b6',
    category: 'Community',
    pageTitle: 'Marriage — Conubium, Fortune Bonus & Spouse Perks',
    description:
      'Imperium marriage (Conubium): how to propose and wed, the proximity fortune bonus, spouse perks (/marry home, /marry msg, /marry heal), divorce with its 24-hour cooldown, and tips for co-mining couples.',
  },
  {
    slug: 'mentor',
    title: 'Mentor',
    blurb: 'Veterans adopt rookies for a mutual mining income bonus and a lump-sum graduation reward at $1M earned.',
    icon: 'users',
    accent: '#2ecc71',
    category: 'Community',
    pageTitle: 'Mentor — Adopt Rookies, Graduate, Get Paid',
    description:
      'The Imperium mentor system: eligibility (24h mentor / 5h mentee playtime), /mentor adopt and /mentor request, the +10% mentee and +5% mentor income bonus, $1M graduation target, rewards, and the /mentor command family.',
  },
  {
    slug: 'outpost',
    title: 'Outposts',
    blurb: 'Two capturable zones that grant a permanent +5% money or +5% tokens to the holding legion — hold by presence.',
    icon: 'shield',
    accent: '#3e7cb1',
    category: 'Combat',
    pageTitle: 'Outposts — Capture, Hold & Legion Boosts',
    description:
      'Imperium outposts: the Denarius and Auctoritas capture zones, the 5-minute presence capture rules, contesting and decay, the legion-wide passive boosts, the BossBar, /outpost info, and tips for holding territory.',
  },
  {
    slug: 'killstreak',
    title: 'Killstreaks',
    blurb: 'Chain PvP kills without dying for escalating milestone broadcasts and bonuses — die and reset to zero.',
    icon: 'swords',
    accent: '#8b0000',
    category: 'Combat',
    pageTitle: 'Killstreaks — Milestones, Broadcasts & Trophies',
    description:
      'Imperium killstreaks: how consecutive kills build and reset on death, kill rewards (money, tokens, bounties, trophies), milestone broadcasts and bonuses, /killstreak and /killstreak top, and tips for keeping a run alive.',
  },
  {
    slug: 'elo',
    title: 'Arena Ranking (ELO)',
    blurb: 'Ranked 1v1 PvP with matchmaking — climb six tiers from Bronze to Master and earn tier-scaled Denarius.',
    icon: 'scale',
    accent: '#d4af37',
    category: 'Combat',
    pageTitle: 'Arena Ranking — ELO Tiers, Queue & Seasons',
    description:
      'Imperium Arena Ranking (ELO): the six tiers from Bronze to Master, ±200-rating matchmaking, /elo queue, the standard ELO formula with K=32, win/loss rewards, monthly seasonal resets, the /elo leaderboard, and tips for climbing.',
  },
  {
    slug: 'lucky-block',
    title: 'Lucky Blocks',
    blurb: 'Place and break mystery sponge blocks for weighted-random cash, tokens, Civitas, or a free rank-up.',
    icon: 'package',
    accent: '#e0533a',
    category: 'Economy',
    pageTitle: 'Lucky Blocks — Types, Pools & Rewards',
    description:
      'Imperium lucky blocks: how to place and break them, the Common and Rare reward pools with weighted odds, the four payout types (money, tokens, beacons, command), how to get blocks, persistence across restarts, and the /luckyblock commands.',
  },
  {
    slug: 'wave-defense',
    title: 'Wave Defense',
    blurb: 'Endless solo PvE — survive escalating waves of mobs for a per-wave Denarius payout that scales with depth.',
    icon: 'skull',
    accent: '#8b0000',
    category: 'Combat',
    pageTitle: 'Wave Defense — Endless Survival & Rewards',
    description:
      'Imperium Endless Wave Survival: how to /wave start a session, wave scaling (mob count, health, damage), the four mob types, the 10-second break, wave × $10,000 rewards, personal-best records, the leaderboard, and survival tips.',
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
