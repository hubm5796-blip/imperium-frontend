// Game data helpers (TypeScript port of gamedata.js).
// All cosmetic / crate / tag definitions mirror the live plugin configs in
// src/data/*.yml so the website always matches the in-game economy.

export const colors = {
  gold: '#d4af37',
  dark: '#0a0a0a',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0a0a',
  white: '#ffffff',
  burgundy: '#8b0000',
} as const;

// ─────────────────────────────────────────────────────────────────────────────
// Ranks — exactly ten, displayed as Roman numerals I–X. No names, no mining
// focus, no descriptions. Just the numeral, a badge color, a cost, and a
// multiplier. This is the entire public contract for ranks.
// ─────────────────────────────────────────────────────────────────────────────

export interface RankInfo {
  id: number;
  roman: string;
  color: string;
}

const ROMAN_MAP: { value: number; numeral: string }[] = [
  { value: 10, numeral: 'X' },
  { value: 9, numeral: 'IX' },
  { value: 5, numeral: 'V' },
  { value: 4, numeral: 'IV' },
  { value: 1, numeral: 'I' },
];

/** Convert an integer (1..10+) to its Roman numeral representation. */
export function toRoman(numeral: number): string {
  let roman = '';
  let num = numeral;
  for (const { value, numeral: n } of ROMAN_MAP) {
    while (num >= value) {
      roman += n;
      num -= value;
    }
  }
  return roman;
}

export interface RankTier {
  name: string;
  color: string;
}

export interface ProgressionRank {
  id: number;
  roman: string;
  /** Badge / accent color for this rank. */
  color: string;
  /** Cost to unlock this rank, in Denarius. */
  cost: number;
  /** Global currency multiplier granted at this rank. */
  multiplier: number;
  /** Compatibility aliases kept so legacy marketing pages keep compiling. */
  title: string;
  focus: string;
  hours: number;
  tier: RankTier;
}

const RANK_DEFS: { id: number; color: string; cost: number; multiplier: number }[] = [
  { id: 1, color: '#9aa0a6', cost: 0, multiplier: 1.0 },
  { id: 2, color: '#cfcfcf', cost: 25000, multiplier: 1.1 },
  { id: 3, color: '#d7a878', cost: 75000, multiplier: 1.25 },
  { id: 4, color: '#e8c563', cost: 175000, multiplier: 1.5 },
  { id: 5, color: '#e0533a', cost: 375000, multiplier: 1.8 },
  { id: 6, color: '#3f74c4', cost: 750000, multiplier: 2.2 },
  { id: 7, color: '#17b978', cost: 1500000, multiplier: 2.7 },
  { id: 8, color: '#4adede', cost: 3000000, multiplier: 3.3 },
  { id: 9, color: '#8a6a4a', cost: 6500000, multiplier: 4.0 },
  { id: 10, color: '#f5e1a4', cost: 12500000, multiplier: 5.0 },
];

/** The Imperium launch ladder: exactly 10 ranks (I–X). */
export const PROGRESSION: ProgressionRank[] = RANK_DEFS.map((r) => ({
  id: r.id,
  roman: toRoman(r.id),
  color: r.color,
  cost: r.cost,
  multiplier: r.multiplier,
  // Back-compat fields — never surfaced to players anymore (the UI uses
  // "Rank {roman}" exclusively), kept so older pages still type-check.
  title: `Rank ${toRoman(r.id)}`,
  focus: '',
  hours: 0,
  tier: { name: `Rank ${toRoman(r.id)}`, color: r.color },
}));

/** Convenience flat list of { id, roman, color } used by quick lookups. */
export const RANKS: RankInfo[] = PROGRESSION.map((r) => ({
  id: r.id,
  roman: r.roman,
  color: r.color,
}));

/** Total number of launch ranks. */
export const RANK_COUNT = PROGRESSION.length;

/** The distinct tiers — kept as a back-compat alias for { name, color }. */
export const RANK_TIERS: RankTier[] = PROGRESSION.map((r) => r.tier);

/** Resolve a rank id (1-based) to its info, clamped to the launch ladder. */
export function getRankInfo(rankId: number): RankInfo {
  const idx = Math.min(Math.max(rankId - 1, 0), RANKS.length - 1);
  const rank = RANKS[idx];
  return { id: rank.id, roman: rank.roman, color: rank.color };
}

// ─────────────────────────────────────────────────────────────────────────────
// Cosmetics — parsed from src/data/cosmetics.yml
// ─────────────────────────────────────────────────────────────────────────────

export type CosmeticType = 'TRAIL' | 'HAT' | 'KILL_EFFECT' | 'MINE_EFFECT';

export type CosmeticRarity = 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY' | 'MYTHIC';

export interface Cosmetic {
  id: string;
  type: CosmeticType;
  name: string;
  description: string;
  material: string;
  rarity: CosmeticRarity;
  /** Cost to unlock in Auctoritas (token currency). */
  cost: number;
  requiredPrestige: number;
  requiredKills: number;
  particle: string;
  donor?: boolean;
}

/** Cosmetic rarity metadata used for borders, badges, and ordering. */
export const COSMETIC_RARITIES: Record<CosmeticRarity, { label: string; color: string; order: number }> = {
  COMMON: { label: 'Common', color: '#9aa0a6', order: 1 },
  RARE: { label: 'Rare', color: '#4adede', order: 2 },
  EPIC: { label: 'Epic', color: '#b06bd6', order: 3 },
  LEGENDARY: { label: 'Legendary', color: '#f5a623', order: 4 },
  MYTHIC: { label: 'Mythic', color: '#ff4d4d', order: 5 },
};

/** Material name → emoji glyph used as the cosmetic icon on the website. */
const MATERIAL_EMOJI: Record<string, string> = {
  BLAZE_POWDER: '🔥', BLAZE_ROD: '🔥', FIRE_CHARGE: '🔥',
  PINK_DYE: '🌸', RED_DYE: '🎩', WHITE_DYE: '☁️', YELLOW_DYE: '🌈',
  SNOWBALL: '❄️', SNOWBALL_BLOCK: '❄️', PACKED_ICE: '❄️', ICE: '❄️',
  ENCHANTED_BOOK: '📚', DRAGON_BREATH: '🐉', END_ROD: '✨', NETHER_STAR: '⭐',
  OBSIDIAN: '🌑', NOTE_BLOCK: '🎵', IRON_SWORD: '⚔️', TOTEM_OF_UNDYING: '🧿',
  BREWING_STAND: '⚗️', SOUL_SAND: '💀', LAVA_BUCKET: '🌋', MAGMA_CREAM: '🌋',
  GOLD_INGOT: '👑', GOLD_BLOCK: '👑', GOLD_NUGGET: '✨', EMERALD: '💚',
  JACK_O_LANTERN: '🎃', GOLDEN_APPLE: '😇', AMETHYST_SHARD: '🔮',
  GUNPOWDER: '💥', SOUL_LANTERN: '💀', GLOWSTONE_DUST: '✨',
  GLOW_INK_SAC: '🌟', CHARCOAL: '💨', REDSTONE: '⚡', BEACON: '🔆',
  DIAMOND: '💎', NETHERITE_INGOT: '⬛',
};

/** Pick an emoji glyph for a Bukkit Material name. */
export function materialGlyph(material: string): string {
  return MATERIAL_EMOJI[material] ?? '🎨';
}

/** Derive a cosmetic rarity from its prestige / kill / donor prerequisites. */
function deriveRarity(prestige: number, kills: number, donor?: boolean): CosmeticRarity {
  if (donor) return 'LEGENDARY';
  if (prestige >= 7 || kills >= 200) return 'MYTHIC';
  if (prestige >= 3 || kills >= 75) return 'LEGENDARY';
  if (prestige >= 1 || kills >= 25) return 'EPIC';
  return 'COMMON';
}

/** Derive an unlock cost in Auctoritas from a cosmetic's rarity. */
function deriveCost(rarity: CosmeticRarity): number {
  switch (rarity) {
    case 'COMMON': return 250;
    case 'RARE': return 750;
    case 'EPIC': return 2000;
    case 'LEGENDARY': return 5000;
    case 'MYTHIC': return 12000;
  }
}

type RawCosmetic = [
  id: string,
  type: CosmeticType,
  name: string,
  description: string,
  material: string,
  particle: string,
  requiredPrestige: number,
  requiredKills: number,
  donor?: boolean,
];

const COSMETIC_DEFS: RawCosmetic[] = [
  // ─── Trails ──────────────────────────────────────────────────────────────
  ['flame_trail', 'TRAIL', "Vulcan's Wake", 'Blazing fire follows your every step!', 'BLAZE_POWDER', 'FLAME', 0, 0],
  ['heart_trail', 'TRAIL', "Venus' Wake", 'Love is in the air wherever you go.', 'PINK_DYE', 'HEART', 0, 0],
  ['snow_trail', 'TRAIL', "Boreas' Wake", 'A frosty winter path sparkles behind you.', 'SNOWBALL', 'SNOWFLAKE', 1, 0],
  ['enchant_trail', 'TRAIL', "Minerva's Wake", 'Magical enchantment glyphs swirl around you.', 'ENCHANTED_BOOK', 'ENCHANT', 0, 0],
  ['dragon_trail', 'TRAIL', "Draco's Wake", 'The breath of the Ender Dragon follows you.', 'DRAGON_BREATH', 'DRAGON_BREATH', 3, 0],
  ['rainbow_trail', 'TRAIL', "Iris' Wake", 'A colorful rainbow streams behind you!', 'YELLOW_DYE', 'HAPPY_VILLAGER', 2, 0],
  ['cloud_trail', 'TRAIL', "Caelum's Wake", 'Wispy clouds billow in your wake.', 'WHITE_DYE', 'CLOUD', 1, 0],
  ['void_trail', 'TRAIL', "Pluto's Wake", 'Dark portal energy surrounds your steps.', 'OBSIDIAN', 'PORTAL', 5, 0],
  ['note_trail', 'TRAIL', "Apollo's Wake", 'Musical notes dance through the air.', 'NOTE_BLOCK', 'NOTE', 0, 0],
  ['crit_trail', 'TRAIL', "Mars' Wake", 'Critical hit sparks erupt with every step.', 'IRON_SWORD', 'CRIT', 0, 50],
  ['totem_trail', 'TRAIL', "Manes' Wake", 'Undying totem energy cascades around you.', 'TOTEM_OF_UNDYING', 'TOTEM_OF_UNDYING', 10, 0],
  ['witch_trail', 'TRAIL', "Circe's Wake", 'Bubbling potion particles trail behind.', 'BREWING_STAND', 'WITCH', 0, 25],
  ['soul_trail', 'TRAIL', "Orcus' Wake", 'Souls of the fallen rise in your wake.', 'SOUL_SAND', 'SOUL_FIRE_FLAME', 4, 0],
  ['lava_trail', 'TRAIL', "Aetna's Wake", 'Dripping magma drops sizzle behind you.', 'LAVA_BUCKET', 'DRIPPING_LAVA', 6, 0],
  ['electric_trail', 'TRAIL', "Jupiter's Wake", 'High-voltage sparks crackle at your heels.', 'END_ROD', 'ELECTRIC_SPARK', 7, 0],
  // ─── Donor-exclusive trails ──────────────────────────────────────────────
  ['donor_patrician_trail', 'TRAIL', 'Patrician Trail', 'Marks you as a Patrician of ImperiumMC.', 'EMERALD', 'HAPPY_VILLAGER', 0, 0, true],
  ['donor_senator_trail', 'TRAIL', 'Consul Trail', 'Marks you as a Consul of ImperiumMC.', 'END_ROD', 'END_ROD', 0, 0, true],
  ['donor_emperor_trail', 'TRAIL', 'Imperator Trail', 'Marks you as the Imperator of ImperiumMC.', 'NETHER_STAR', 'TOTEM_OF_UNDYING', 0, 0, true],
  // ─── Hats ────────────────────────────────────────────────────────────────
  ['santa_hat', 'HAT', 'Saturnalia Cap', 'Jolly holiday headwear. Ho ho ho!', 'RED_DYE', 'SNOWFLAKE', 0, 0],
  ['crown_hat', 'HAT', 'Golden Laurel Wreath', 'Only true royalty wears this shimmering crown.', 'GOLD_INGOT', 'CRIT', 5, 0],
  ['pumpkin_hat', 'HAT', 'Larva Mask', 'Spooky seasonal headwear for the brave.', 'JACK_O_LANTERN', 'FLAME', 0, 0],
  ['angel_halo', 'HAT', 'Corona Divina', 'Shine like the heavens above.', 'GOLDEN_APPLE', 'HAPPY_VILLAGER', 8, 0],
  ['devil_horns', 'HAT', "Furor's Horns", 'Embrace your dark, fiery side.', 'BLAZE_ROD', 'FLAME', 0, 100],
  ['ice_crown', 'HAT', "Boreas' Crown", 'A crystalline crown of eternal winter.', 'PACKED_ICE', 'SNOWFLAKE', 7, 0],
  ['wizard_hat', 'HAT', "Magus' Cap", 'Arcane power emanates from this ancient hat.', 'AMETHYST_SHARD', 'ENCHANT', 3, 0],
  // ─── Kill effects ────────────────────────────────────────────────────────
  ['explosion_kill', 'KILL_EFFECT', "Ballista's Strike", 'Enemies explode in a burst of particles!', 'GUNPOWDER', 'EXPLOSION', 0, 0],
  ['lightning_kill', 'KILL_EFFECT', "Fulmen's Strike", 'Lightning crackles at your kill location.', 'END_ROD', 'ELECTRIC_SPARK', 0, 25],
  ['confetti_kill', 'KILL_EFFECT', 'Saturnalia Burst', 'Celebrate each victory with flying confetti!', 'PINK_DYE', 'TOTEM_OF_UNDYING', 0, 0],
  ['flame_kill', 'KILL_EFFECT', 'Pyre of Mars', 'Enemies burst into flame upon defeat!', 'FIRE_CHARGE', 'FLAME', 2, 0],
  ['void_kill', 'KILL_EFFECT', "Pluto's Annihilation", 'Vanquish foes into the void itself.', 'OBSIDIAN', 'PORTAL', 6, 200],
  ['rainbow_kill', 'KILL_EFFECT', "Iris' Burst", 'A rainbow explosion marks each glorious victory.', 'YELLOW_DYE', 'HAPPY_VILLAGER', 4, 50],
  ['soul_kill', 'KILL_EFFECT', "Charon's Release", 'Release the souls of your defeated foes.', 'SOUL_SAND', 'SOUL_FIRE_FLAME', 5, 100],
  // ─── Mine effects ────────────────────────────────────────────────────────
  ['sparkle_mine', 'MINE_EFFECT', "Gemma's Sparkle", 'Sparkling particles erupt from each block broken.', 'GLOWSTONE_DUST', 'END_ROD', 0, 0],
  ['blizzard_mine', 'MINE_EFFECT', "Aquilo's Blizzard", 'A snowstorm erupts with each swing!', 'SNOWBALL', 'SNOWFLAKE', 3, 0],
  ['glow_mine', 'MINE_EFFECT', "Lumen's Glow", 'Glowing magical energy surrounds every mined block.', 'GLOW_INK_SAC', 'GLOW', 1, 0],
  ['soul_mine', 'MINE_EFFECT', "Dis' Delve", 'Ethereal souls rise from each block you mine.', 'SOUL_SAND', 'SOUL_FIRE_FLAME', 0, 0],
  ['drip_mine', 'MINE_EFFECT', "Midas' Drip", 'Golden droplets cascade from each broken block.', 'GOLD_NUGGET', 'DRIPPING_HONEY', 0, 0],
  ['smoke_mine', 'MINE_EFFECT', "Vulcan's Signal", 'Mystical smoke rises with every successful break.', 'CHARCOAL', 'CAMPFIRE_SIGNAL_SMOKE', 0, 0],
  ['lava_mine', 'MINE_EFFECT', "Vulcan's Drip", 'Magma droplets rain from your shattered blocks!', 'MAGMA_CREAM', 'DRIPPING_LAVA', 4, 0],
  ['electric_mine', 'MINE_EFFECT', "Discordia's Spark", 'Electric sparks fly with every block you break!', 'REDSTONE', 'ELECTRIC_SPARK', 6, 0],
];

export const COSMETICS: Cosmetic[] = COSMETIC_DEFS.map(([id, type, name, description, material, particle, requiredPrestige, requiredKills, donor]) => {
  const rarity = deriveRarity(requiredPrestige, requiredKills, donor);
  return {
    id,
    type,
    name,
    description,
    material,
    particle,
    requiredPrestige,
    requiredKills,
    donor,
    rarity,
    cost: deriveCost(rarity),
  };
});

export const COSMETIC_TYPE_LABELS: Record<CosmeticType, string> = {
  TRAIL: 'Trails',
  HAT: 'Hats',
  KILL_EFFECT: 'Kill Effects',
  MINE_EFFECT: 'Mine Effects',
};

// ─────────────────────────────────────────────────────────────────────────────
// Crates — parsed from src/data/crates.yml (7 tiers)
// ─────────────────────────────────────────────────────────────────────────────

export type CrateTier = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic' | 'godly';
export type CrateAnimation = 'SPIN' | 'ROTATE' | 'MATRIX';

export interface CrateReward {
  id: string;
  display: string;
  material: string;
  weight: number;
}

export interface Crate {
  id: string;
  /** Raw tier key from the config. */
  tier: CrateTier;
  /** Human-readable name with color tags stripped. */
  name: string;
  icon: string;
  animation: CrateAnimation;
  broadcastRare: boolean;
  /** Cost in Aureus (premium currency) to buy a key. */
  keyCost: number;
  rewards: CrateReward[];
}

const CRATE_DEFS: Omit<Crate, 'keyCost'>[] = [
  {
    id: 'basic',
    tier: 'common',
    name: "Plebeian's Chest",
    icon: 'CHEST',
    animation: 'SPIN',
    broadcastRare: false,
    rewards: [
      { id: 'money_5k', display: '5,000 Denarius', material: 'GOLD_NUGGET', weight: 50 },
      { id: 'money_10k', display: '10,000 Denarius', material: 'GOLD_INGOT', weight: 30 },
      { id: 'tokens_200', display: '200 Auctoritas', material: 'EMERALD', weight: 30 },
      { id: 'rankup', display: 'Free Rankup', material: 'PAPER', weight: 10 },
    ],
  },
  {
    id: 'uncommon',
    tier: 'uncommon',
    name: "Legionary's Chest",
    icon: 'BARREL',
    animation: 'SPIN',
    broadcastRare: false,
    rewards: [
      { id: 'money_25k', display: '25,000 Denarius', material: 'GOLD_INGOT', weight: 40 },
      { id: 'tokens_500', display: '500 Auctoritas', material: 'EMERALD', weight: 35 },
      { id: 'beacons_5', display: '5 Civitas', material: 'BEACON', weight: 25 },
    ],
  },
  {
    id: 'rare',
    tier: 'rare',
    name: "Centurion's Coffer",
    icon: 'ENDER_CHEST',
    animation: 'ROTATE',
    broadcastRare: true,
    rewards: [
      { id: 'money_100k', display: '100,000 Denarius', material: 'GOLD_BLOCK', weight: 35 },
      { id: 'tokens_2000', display: '2,000 Auctoritas', material: 'EMERALD_BLOCK', weight: 30 },
      { id: 'beacons_20', display: '20 Civitas', material: 'BEACON', weight: 25 },
      { id: 'prestige_token', display: 'Prestige Token', material: 'NETHER_STAR', weight: 10 },
    ],
  },
  {
    id: 'epic',
    tier: 'epic',
    name: "Praetorian's Vault",
    icon: 'PURPLE_SHULKER_BOX',
    animation: 'ROTATE',
    broadcastRare: true,
    rewards: [
      { id: 'money_500k', display: '500,000 Denarius', material: 'GOLD_BLOCK', weight: 30 },
      { id: 'tokens_5000', display: '5,000 Auctoritas', material: 'DIAMOND', weight: 25 },
      { id: 'beacons_50', display: '50 Civitas', material: 'BEACON', weight: 25 },
      { id: 'gc_10', display: '10 Aureus', material: 'PAPER', weight: 15 },
      { id: 'rank_max', display: 'Rank to Max', material: 'NETHER_STAR', weight: 5 },
    ],
  },
  {
    id: 'legendary',
    tier: 'legendary',
    name: "Senator's Reliquary",
    icon: 'GOLD_BLOCK',
    animation: 'MATRIX',
    broadcastRare: true,
    rewards: [
      { id: 'money_2m', display: '2,000,000 Denarius', material: 'NETHERITE_INGOT', weight: 25 },
      { id: 'tokens_20k', display: '20,000 Auctoritas', material: 'DIAMOND_BLOCK', weight: 20 },
      { id: 'beacons_200', display: '200 Civitas', material: 'BEACON', weight: 20 },
      { id: 'gc_50', display: '50 Aureus', material: 'PAPER', weight: 20 },
      { id: 'godly_key', display: 'Godly Crate Key', material: 'TRIPWIRE_HOOK', weight: 5 },
      { id: 'prestige_x5', display: 'Prestige x5', material: 'NETHER_STAR', weight: 10 },
    ],
  },
  {
    id: 'mythic',
    tier: 'mythic',
    name: "Caesar's Imperial Chest",
    icon: 'NETHER_STAR',
    animation: 'MATRIX',
    broadcastRare: true,
    rewards: [
      { id: 'money_10m', display: '10,000,000 Denarius', material: 'NETHERITE_BLOCK', weight: 25 },
      { id: 'tokens_100k', display: '100,000 Auctoritas', material: 'DIAMOND_BLOCK', weight: 20 },
      { id: 'beacons_1000', display: '1,000 Civitas', material: 'BEACON', weight: 20 },
      { id: 'gc_200', display: '200 Aureus', material: 'PAPER', weight: 20 },
      { id: 'godly_keys_3', display: 'Godly Key x3', material: 'TRIPWIRE_HOOK', weight: 15 },
    ],
  },
  {
    id: 'godly',
    tier: 'godly',
    name: 'Divine Chest of the Pantheon',
    icon: 'BEACON',
    animation: 'MATRIX',
    broadcastRare: true,
    rewards: [
      { id: 'money_50m', display: '50,000,000 Denarius', material: 'NETHERITE_BLOCK', weight: 20 },
      { id: 'tokens_500k', display: '500,000 Auctoritas', material: 'DIAMOND_BLOCK', weight: 18 },
      { id: 'beacons_5000', display: '5,000 Civitas', material: 'BEACON', weight: 18 },
      { id: 'gc_500', display: '500 Aureus', material: 'PAPER', weight: 18 },
      { id: 'prestige_x10', display: 'Prestige x10', material: 'NETHER_STAR', weight: 15 },
      { id: 'mythic_keys_3', display: 'Mythic Key x3', material: 'TRIPWIRE_HOOK', weight: 6 },
      { id: 'op_rank', display: 'OP Rank', material: 'BEDROCK', weight: 5 },
    ],
  },
];

/** Display metadata for each crate tier, used for theming + ordering. */
export const CRATE_TIERS: Record<CrateTier, { label: string; color: string; order: number }> = {
  common: { label: 'Common', color: '#9aa0a6', order: 1 },
  uncommon: { label: 'Uncommon', color: '#55ef9f', order: 2 },
  rare: { label: 'Rare', color: '#4adede', order: 3 },
  epic: { label: 'Epic', color: '#b06bd6', order: 4 },
  legendary: { label: 'Legendary', color: '#f5a623', order: 5 },
  mythic: { label: 'Mythic', color: '#ff4d4d', order: 6 },
  godly: { label: 'Godly', color: '#f5e1a4', order: 7 },
};

/** Aureus key cost per tier. */
const CRATE_KEY_COST: Record<CrateTier, number> = {
  common: 1,
  uncommon: 3,
  rare: 8,
  epic: 20,
  legendary: 45,
  mythic: 120,
  godly: 300,
};

export const CRATES: Crate[] = CRATE_DEFS.map((c) => ({
  ...c,
  keyCost: CRATE_KEY_COST[c.tier],
}));

/** Resolve a crate by id. */
export function getCrate(id: string): Crate | undefined {
  return CRATES.find((c) => c.id === id);
}

/** Weighted random pick of a reward from a crate. */
export function rollCrate(crate: Crate): CrateReward {
  const total = crate.rewards.reduce((sum, r) => sum + r.weight, 0);
  let roll = Math.random() * total;
  for (const reward of crate.rewards) {
    roll -= reward.weight;
    if (roll <= 0) return reward;
  }
  return crate.rewards[crate.rewards.length - 1];
}

// ─────────────────────────────────────────────────────────────────────────────
// Tags — parsed from src/data/tags.yml
// ─────────────────────────────────────────────────────────────────────────────

export type TagRarity =
  | 'COMMON'
  | 'UNCOMMON'
  | 'RARE'
  | 'EPIC'
  | 'LEGENDARY'
  | 'PRESTIGE'
  | 'DONOR'
  | 'STAFF'
  | 'SEASONAL'
  | 'LEGION'
  | 'ACHIEVEMENT';

export interface Tag {
  id: string;
  /** The player-facing name, e.g. "Fossor". */
  name: string;
  /** The full bracketed tag text shown before the player name in chat. */
  display: string;
  rarity: TagRarity;
  order: number;
}

export const TAG_RARITIES: Record<TagRarity, { label: string; color: string; order: number }> = {
  COMMON: { label: 'Common', color: '#9aa0a6', order: 1 },
  UNCOMMON: { label: 'Uncommon', color: '#55ef9f', order: 2 },
  RARE: { label: 'Rare', color: '#4adede', order: 3 },
  EPIC: { label: 'Epic', color: '#b06bd6', order: 4 },
  LEGENDARY: { label: 'Legendary', color: '#f5a623', order: 5 },
  PRESTIGE: { label: 'Prestige', color: '#ff8ad8', order: 6 },
  DONOR: { label: 'Donor', color: '#7df9c0', order: 7 },
  STAFF: { label: 'Staff', color: '#ff6b6b', order: 8 },
  SEASONAL: { label: 'Seasonal', color: '#f7d774', order: 9 },
  LEGION: { label: 'Legion', color: '#ff8c5a', order: 10 },
  ACHIEVEMENT: { label: 'Achievement', color: '#ffe066', order: 11 },
};

/** All tag rarities in display order. */
export const TAG_RARITY_ORDER: TagRarity[] = (
  Object.entries(TAG_RARITIES) as [TagRarity, { order: number }][]
)
  .sort((a, b) => a[1].order - b[1].order)
  .map(([r]) => r);

/** Strip Minecraft legacy color/format codes (<gray>, <bold>, etc.) and nested
 *  tags from a display string, returning the plain bracketed text. */
function stripColorTags(input: string): string {
  return input
    .replace(/<\/?#[0-9a-fA-F]+>/g, '')
    .replace(/<\/?(?:gray|white|black|dark_blue|dark_green|dark_aqua|dark_red|dark_purple|gold|gray|blue|green|aqua|red|light_purple|yellow|white|bold|italic|underline|strikethrough|obfuscated|gradient)>/g, '')
    .trim();
}

const TAG_DEFS: [id: string, name: string, display: string, rarity: TagRarity, order: number][] = [
  // ─── Common ──────────────────────────────────────────────────────────────
  ['prisoner', 'Prisoner', '[Prisoner]', 'COMMON', 1],
  ['miner', 'Fossor', '[Fossor]', 'COMMON', 2],
  ['grinder', 'Operarius', '[Operarius]', 'COMMON', 3],
  ['hustle', 'Industria', '[Industria]', 'COMMON', 4],
  ['rookie', 'Tiro', '[Tiro]', 'COMMON', 5],
  ['digger', 'Digger', '[Digger]', 'COMMON', 6],
  ['newcomer', 'Newcomer', '[Newcomer]', 'COMMON', 7],
  // ─── Uncommon ────────────────────────────────────────────────────────────
  ['iron_fist', 'Manus Ferrea', '[Manus Ferrea]', 'UNCOMMON', 10],
  ['gold_rush', 'Aurarius', '[Aurarius]', 'UNCOMMON', 11],
  ['diamond_cutter', 'Gemmarius', '[Gemmarius]', 'UNCOMMON', 12],
  ['night_owl', 'Noctua', '[Noctua]', 'UNCOMMON', 13],
  ['speedrunner', 'Cursor', '[Cursor]', 'UNCOMMON', 14],
  ['enforcer', 'Lictor', '[Lictor]', 'UNCOMMON', 15],
  ['crafter', 'Faber', '[Faber]', 'UNCOMMON', 16],
  ['sharpshooter', 'Sagittarius', '[Sagittarius]', 'UNCOMMON', 17],
  ['beast', 'Bestia', '[Bestia]', 'UNCOMMON', 18],
  // ─── Rare ────────────────────────────────────────────────────────────────
  ['champion', 'Victor Maximus', '[Victor Maximus]', 'RARE', 20],
  ['warlord', 'Dux Bellorum', '[Dux Bellorum]', 'RARE', 21],
  ['phantom', 'Umbra', '[Umbra]', 'RARE', 22],
  ['inferno', 'Vulcanus', '[Vulcanus]', 'RARE', 23],
  ['glacier', 'Glacies', '[Glacies]', 'RARE', 24],
  ['titan', 'Titan', '[Titan]', 'RARE', 25],
  ['assassin', 'Sicarius', '[Sicarius]', 'RARE', 26],
  ['outlaw', 'Proscriptus', '[Proscriptus]', 'RARE', 27],
  ['thunderstruck', 'Fulminatus', '[Fulminatus]', 'RARE', 28],
  ['spectre', 'Lemures', '[Lemures]', 'RARE', 29],
  ['berserker', 'Furens', '[Furens]', 'RARE', 30],
  // ─── Epic ────────────────────────────────────────────────────────────────
  ['legend', 'Legendarius', '[Legendarius]', 'EPIC', 30],
  ['overlord', 'Imperator', '[Imperator]', 'EPIC', 31],
  ['demigod', 'Semideus', '[Semideus]', 'EPIC', 32],
  ['sorcerer', 'Magus', '[Magus]', 'EPIC', 33],
  ['warmaster', 'Magister Belli', '[Magister Belli]', 'EPIC', 34],
  ['tempest', 'Tempestas', '[Tempestas]', 'EPIC', 35],
  ['colossus', 'Colossus', '[Colossus]', 'EPIC', 36],
  ['archmage', 'Archimagus', '[Archimagus]', 'EPIC', 37],
  ['battlelord', 'Dux Proelii', '[Dux Proelii]', 'EPIC', 38],
  // ─── Legendary ───────────────────────────────────────────────────────────
  ['kingpin', 'Princeps', '[Princeps]', 'LEGENDARY', 40],
  ['godlike', 'Divinus', '[Divinus]', 'LEGENDARY', 41],
  ['immortal', 'Immortalis', '[Immortalis]', 'LEGENDARY', 42],
  ['shadow_king', 'Rex Umbrarum', '[Rex Umbrarum]', 'LEGENDARY', 43],
  ['eternal', 'Aeternus', '[Aeternus]', 'LEGENDARY', 44],
  ['celestial', 'Caelestis', '[Caelestis]', 'LEGENDARY', 45],
  ['nexus', 'Convergentia', '[Convergentia]', 'LEGENDARY', 46],
  // ─── Prestige ────────────────────────────────────────────────────────────
  ['prestige_1', 'Prestige I', '[P1]', 'PRESTIGE', 50],
  ['prestige_3', 'Prestige III', '[P3]', 'PRESTIGE', 51],
  ['prestige_5', 'Prestige V', '[P5]', 'PRESTIGE', 52],
  ['prestige_10', 'Prestige X', '[P10]', 'PRESTIGE', 53],
  ['prestige_15', 'Prestige XV', '[P15]', 'PRESTIGE', 54],
  ['prestige_20', 'Prestige XX', '[P20]', 'PRESTIGE', 55],
  ['prestige_25', 'Prestige XXV', '[P25]', 'PRESTIGE', 56],
  // ─── Donor ───────────────────────────────────────────────────────────────
  ['vip', 'Patronus', '[Patronus]', 'DONOR', 60],
  ['vip_plus', 'Patronus Maximus', '[Patronus Maximus]', 'DONOR', 61],
  ['mvp', 'Victor', '[Victor]', 'DONOR', 62],
  ['mvp_plus', 'Victor Maximus', '[Victor Maximus]', 'DONOR', 63],
  ['elite', 'Praetorianus', '[Praetorianus]', 'DONOR', 64],
  ['titan_donor', 'Titan Patronus', '[Titan Patronus]', 'DONOR', 65],
  // ─── Staff ───────────────────────────────────────────────────────────────
  ['helper', 'Adiutor', '[Adiutor]', 'STAFF', 70],
  ['mod', 'Moderator', '[Mod]', 'STAFF', 71],
  ['admin', 'Admin', '[Admin]', 'STAFF', 72],
  ['owner', 'Dominus', '[Dominus]', 'STAFF', 73],
  ['developer', 'Artifex', '[Artifex]', 'STAFF', 74],
  // ─── Seasonal ────────────────────────────────────────────────────────────
  ['halloween', 'Lemuria', '[Lemuria]', 'SEASONAL', 80],
  ['christmas', 'Saturnalia', '[Saturnalia]', 'SEASONAL', 81],
  ['new_year', 'Kalendae', '[Kalendae]', 'SEASONAL', 82],
  ['anniversary', 'Dies Natalis', '[Dies Natalis]', 'SEASONAL', 83],
  ['summer', 'Aestas', '[Aestas]', 'SEASONAL', 84],
  ['valentine', 'Lupercalia', '[Lupercalia]', 'SEASONAL', 85],
  // ─── Legion ──────────────────────────────────────────────────────────────
  ['legion_leader', 'Legion Leader', '[Legion Leader]', 'LEGION', 90],
  ['legion_officer', 'Officer', '[Officer]', 'LEGION', 91],
  ['legion_elite', 'Legion Elite', '[Legion Elite]', 'LEGION', 92],
  // ─── Achievement ─────────────────────────────────────────────────────────
  ['top_miner', 'Fossor Maximus', '[Fossor Maximus]', 'ACHIEVEMENT', 100],
  ['rich', 'Dives', '[Dives]', 'ACHIEVEMENT', 101],
  ['speedster', 'Velox', '[Velox]', 'ACHIEVEMENT', 102],
  ['veteran', 'Veteran', '[Veteran]', 'ACHIEVEMENT', 103],
  ['billion_club', 'Croesus', '[Croesus]', 'ACHIEVEMENT', 104],
  ['enchant_master', 'Magus Maximus', '[Magus Maximus]', 'ACHIEVEMENT', 105],
  ['combo_king', 'Rex Ictuum', '[Rex Ictuum]', 'ACHIEVEMENT', 106],
  ['bomb_expert', 'Vulcani Peritus', '[Vulcani Peritus]', 'ACHIEVEMENT', 107],
  ['pet_master', 'Bestiarius', '[Bestiarius]', 'ACHIEVEMENT', 108],
  ['fashion_icon', 'Elegantiae Princeps', '[Elegantiae Princeps]', 'ACHIEVEMENT', 109],
];

export const TAGS: Tag[] = TAG_DEFS.map(([id, name, display, rarity, order]) => ({
  id,
  name,
  display: stripColorTags(display),
  rarity,
  order,
})).sort((a, b) => {
  const ra = TAG_RARITIES[a.rarity].order;
  const rb = TAG_RARITIES[b.rarity].order;
  if (ra !== rb) return ra - rb;
  return a.order - b.order;
});

/** Count of available tags. */
export const TAG_COUNT = TAGS.length;

// ─────────────────────────────────────────────────────────────────────────────
// Prestige — 8 historical eras of the Roman world.
// After reaching the final rank, players prestige to restart the climb
// through a new era. Each era reskins the world and brings richer rewards.
// ─────────────────────────────────────────────────────────────────────────────

export interface Era {
  name: string;
  year: string;
  id: number;
  description: string;
  color: string;
}

export const PRESTIGE_MAX = 8;

export const ERAS: Era[] = [
  {
    name: 'Early Republic',
    year: '509 BC',
    id: 1,
    description: 'The founding of Rome. Kings are overthrown, the Republic is born, and citizens first taste liberty.',
    color: '#9aa0a6',
  },
  {
    name: 'Middle Republic',
    year: '300 BC',
    id: 2,
    description: 'Rome expands through Italy, the Punic Wars rage, and the legions march on Carthage.',
    color: '#d7a878',
  },
  {
    name: 'Late Republic',
    year: '100 BC',
    id: 3,
    description: 'Caesar crosses the Rubicon. The Republic fractures as ambition outpaces tradition.',
    color: '#e8c563',
  },
  {
    name: 'Imperial Era',
    year: '27 BC',
    id: 4,
    description: 'Augustus is crowned. The Empire begins — an age of stability, roads, and monuments.',
    color: '#e0533a',
  },
  {
    name: 'Pax Romana',
    year: '100 AD',
    id: 5,
    description: 'The golden age. Trade flourishes, the Colosseum rises, and Rome rules the known world.',
    color: '#3f74c4',
  },
  {
    name: 'Late Empire',
    year: '300 AD',
    id: 6,
    description: 'Constantine converts, the capital shifts East, and the Empire splits in two.',
    color: '#b06bd6',
  },
  {
    name: 'Fall of Rome',
    year: '476 AD',
    id: 7,
    description: 'Barbarians at the gates. The Western Empire crumbles, but the East endures.',
    color: '#17b978',
  },
  {
    name: 'Byzantine Ascendancy',
    year: '600 AD',
    id: 8,
    description: 'From the ashes, Constantinople rises. The Roman legacy continues in the East.',
    color: '#f5e1a4',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Donor tiers — synced 1:1 from DonorTier.kt (the live plugin enum).
// These are REAL monthly/permanent supporter tiers. Supporter perks that
// enhance your journey — cosmetics, boosters, auto-sell, and sell bonuses.
// The sell-multiplier bonus is capped at +35% for Imperator.
// ─────────────────────────────────────────────────────────────────────────────

export interface DonorTier {
  /** Internal enum name from DonorTier.kt (uppercase). */
  id: string;
  /** Display name (proper case). */
  name: string;
  level: number;
  /** Monthly subscription price in USD. 0 = free tier. */
  monthlyUsd: number;
  /** One-time permanent price in USD. */
  permanentUsd: number;
  /** Monthly cosmetic crate quota (-1 = unlimited). */
  cosmeticQuota: number;
  /** Monthly Aureus granted (round(permanentUsd × 0.05 × 100), i.e. 5% of lifetime × 100). */
  monthlyAureus: number;
  /** Donor sell-multiplier bonus (level × 0.02, per DonorTier.kt). */
  sellBonusPct: number;
  /** The cosmetic trail unlocked at this tier (if any). */
  trailId?: string;
  /** Monthly booster hours included (2x sell booster). 0 = none. */
  monthlyBoosterHours: number;
  /** Auto-sell percentage (automatically sells mined blocks). 0 = off. */
  autoSellPct: number;
  /** XP gain bonus percentage. */
  xpBonusPct: number;
  color: string;
  icon: string;
  /** Short tagline for cards/marketing. */
  tagline: string;
  /** PayNow product id for the monthly subscription. Absent for the free Servus tier. */
  paynowSubscriptionProductId?: string;
  /** PayNow product id for the one-time lifetime purchase. Absent for the free Servus tier. */
  paynowLifetimeProductId?: string;
  /** Generated emblem artwork for this rank (square, PayNow product image). Absent for Servus. */
  emblemUrl?: string;
  /** URL-safe slug for the tier's detail page (/store/[slug]). */
  slug?: string;
}

export const DONOR_TIERS: DonorTier[] = [
  {
    id: 'SERVUS',
    name: 'Servus',
    level: 0,
    monthlyUsd: 0,
    permanentUsd: 0,
    cosmeticQuota: 0,
    monthlyAureus: 0,
    sellBonusPct: 0,
    monthlyBoosterHours: 0,
    autoSellPct: 0,
    xpBonusPct: 0,
    color: '#9aa0a6',
    icon: '◈',
    tagline: 'The free tier — every player starts here. Full game access, always.',
  },
  {
    id: 'PEREGRINUS',
    name: 'Peregrinus',
    level: 1,
    monthlyUsd: 2.99,
    permanentUsd: 14.99,
    cosmeticQuota: 2,
    monthlyAureus: 75,
    sellBonusPct: 5,
    monthlyBoosterHours: 2,
    autoSellPct: 0,
    xpBonusPct: 5,
    color: '#cfcfcf',
    icon: '⚸',
    tagline: 'A traveler supporting the realm. 2 crates + 5% sell bonus + 2hr booster monthly.',
    paynowSubscriptionProductId: '586713857251082240',
    paynowLifetimeProductId: '587751069837164544',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/3f6cd828-a298-45d4-0279-f4ad492cda00/public',
    slug: 'peregrinus',
  },
  {
    id: 'PLEBEIAN',
    name: 'Plebeian',
    level: 2,
    monthlyUsd: 5.99,
    permanentUsd: 29.99,
    cosmeticQuota: 3,
    monthlyAureus: 150,
    sellBonusPct: 10,
    monthlyBoosterHours: 4,
    autoSellPct: 10,
    xpBonusPct: 10,
    color: '#d7a878',
    icon: '⚔',
    tagline: 'A citizen of Rome. 3 crates + 10% sell bonus + 10% auto-sell.',
    paynowSubscriptionProductId: '587751422515216384',
    paynowLifetimeProductId: '587751431704944640',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/02103e15-38e6-4e57-b345-a7dcb1543900/public',
    slug: 'plebeian',
  },
  {
    id: 'LIBERTUS',
    name: 'Libertus',
    level: 3,
    monthlyUsd: 8.99,
    permanentUsd: 44.99,
    cosmeticQuota: 4,
    monthlyAureus: 225,
    sellBonusPct: 15,
    monthlyBoosterHours: 6,
    autoSellPct: 25,
    xpBonusPct: 15,
    color: '#e8c563',
    icon: '⚜',
    tagline: 'A freed supporter. 4 crates + 15% sell bonus + 25% auto-sell.',
    paynowSubscriptionProductId: '587751440877887488',
    paynowLifetimeProductId: '587751448431828992',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/e81df896-d88d-4f51-f936-945a2c226600/public',
    slug: 'libertus',
  },
  {
    id: 'EQUES',
    name: 'Eques',
    level: 4,
    monthlyUsd: 11.99,
    permanentUsd: 59.99,
    cosmeticQuota: 5,
    monthlyAureus: 300,
    sellBonusPct: 20,
    monthlyBoosterHours: 10,
    autoSellPct: 50,
    xpBonusPct: 20,
    color: '#e0533a',
    icon: '♞',
    tagline: 'Knight of the equestrian order. 5 crates + 20% sell bonus + 50% auto-sell.',
    paynowSubscriptionProductId: '587751459118911488',
    paynowLifetimeProductId: '587751466760933376',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/e8bf5af0-2ee7-4d18-eee4-4a31e097e900/public',
    slug: 'eques',
  },
  {
    id: 'PATRICIAN',
    name: 'Patrician',
    level: 5,
    monthlyUsd: 17.99,
    permanentUsd: 89.99,
    cosmeticQuota: 10,
    monthlyAureus: 450,
    sellBonusPct: 25,
    monthlyBoosterHours: 15,
    autoSellPct: 75,
    xpBonusPct: 25,
    trailId: 'donor_patrician_trail',
    color: '#3f74c4',
    icon: '◆',
    tagline: 'Noble blood. 10 crates + 25% sell bonus + 75% auto-sell + exclusive trail.',
    paynowSubscriptionProductId: '587751475954851840',
    paynowLifetimeProductId: '587751485048094720',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/c952596e-32a4-49d0-6738-86497c2c4700/public',
    slug: 'patrician',
  },
  {
    id: 'CONSUL',
    name: 'Consul',
    level: 6,
    monthlyUsd: 23.99,
    permanentUsd: 119.99,
    cosmeticQuota: 20,
    monthlyAureus: 600,
    sellBonusPct: 30,
    monthlyBoosterHours: 20,
    autoSellPct: 100,
    xpBonusPct: 30,
    trailId: 'donor_senator_trail',
    color: '#b06bd6',
    icon: '🏛',
    tagline: 'Consul of the senate. 20 crates + 30% sell bonus + full auto-sell.',
    paynowSubscriptionProductId: '587751494204264448',
    paynowLifetimeProductId: '587751501867257856',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/49dab8a0-713f-4d70-d604-8a42d88fed00/public',
    slug: 'consul',
  },
  {
    id: 'IMPERATOR',
    name: 'Imperator',
    level: 7,
    monthlyUsd: 29.99,
    permanentUsd: 149.99,
    cosmeticQuota: -1,
    monthlyAureus: 750,
    sellBonusPct: 35,
    monthlyBoosterHours: 30,
    autoSellPct: 100,
    xpBonusPct: 40,
    trailId: 'donor_emperor_trail',
    color: '#f5e1a4',
    icon: '👑',
    tagline: 'The apex. Unlimited cosmetics + 35% sell bonus + full auto-sell + 30hr booster.',
    paynowSubscriptionProductId: '587751512696950784',
    paynowLifetimeProductId: '587751519030345728',
    emblemUrl: 'https://imagedelivery.net/X9Tw3lClLTBX0eQsukZAYA/ae3f8543-38ee-43b4-3e61-8f8bef32d200/public',
    slug: 'imperator',
  },
];

/** Paid donor tiers (excludes the free Servus tier). */
export const PAID_DONOR_TIERS: DonorTier[] = DONOR_TIERS.filter((t) => t.level > 0);

// ─────────────────────────────────────────────────────────────────────────────
// Lifetime rank upgrades — pay-the-difference PayNow products that swap a
// player's LuckPerms donor group from one lifetime tier to the next. Only
// for players who already own a lifetime tier (not monthly subscribers —
// those change tiers via the dashboard's subscription preview/change flow).
// ─────────────────────────────────────────────────────────────────────────────

export interface RankUpgrade {
  fromId: string;
  toId: string;
  priceUsd: number;
  paynowProductId: string;
}

export const RANK_UPGRADES: RankUpgrade[] = [
  { fromId: 'PEREGRINUS', toId: 'PLEBEIAN', priceUsd: 15, paynowProductId: '587789607240728576' },
  { fromId: 'PLEBEIAN', toId: 'LIBERTUS', priceUsd: 15, paynowProductId: '587789619249029120' },
  { fromId: 'LIBERTUS', toId: 'EQUES', priceUsd: 15, paynowProductId: '587789629961273344' },
  { fromId: 'EQUES', toId: 'PATRICIAN', priceUsd: 30, paynowProductId: '587789640614805504' },
  { fromId: 'PATRICIAN', toId: 'CONSUL', priceUsd: 30, paynowProductId: '587789652820234240' },
  { fromId: 'CONSUL', toId: 'IMPERATOR', priceUsd: 30, paynowProductId: '587789661796048896' },
];

// ─────────────────────────────────────────────────────────────────────────────
// Aureus packs — direct currency purchases. $1 = 100 base Aureus; larger packs
// carry a bulk bonus on top of the base amount. Synced 1:1 with the real
// PayNow products (each delivers via `currency give {player} aureus <total>`).
// ─────────────────────────────────────────────────────────────────────────────

export interface AureusPack {
  priceUsd: number;
  baseAureus: number;
  bonusPct: number;
  bonusAureus: number;
  totalAureus: number;
  paynowProductId: string;
}

export const AUREUS_PACKS: AureusPack[] = [
  { priceUsd: 5, baseAureus: 500, bonusPct: 0, bonusAureus: 0, totalAureus: 500, paynowProductId: '588822537060753408' },
  { priceUsd: 10, baseAureus: 1000, bonusPct: 0, bonusAureus: 0, totalAureus: 1000, paynowProductId: '588822549299724288' },
  { priceUsd: 15, baseAureus: 1500, bonusPct: 0, bonusAureus: 0, totalAureus: 1500, paynowProductId: '588822560213311488' },
  { priceUsd: 25, baseAureus: 2500, bonusPct: 10, bonusAureus: 250, totalAureus: 2750, paynowProductId: '588822572762660864' },
  { priceUsd: 50, baseAureus: 5000, bonusPct: 12, bonusAureus: 600, totalAureus: 5600, paynowProductId: '588822585022619648' },
  { priceUsd: 100, baseAureus: 10000, bonusPct: 15, bonusAureus: 1500, totalAureus: 11500, paynowProductId: '588822595898445824' },
  { priceUsd: 150, baseAureus: 15000, bonusPct: 18, bonusAureus: 2700, totalAureus: 17700, paynowProductId: '588822608615571456' },
  { priceUsd: 200, baseAureus: 20000, bonusPct: 20, bonusAureus: 4000, totalAureus: 24000, paynowProductId: '588822619780812800' },
  { priceUsd: 250, baseAureus: 25000, bonusPct: 25, bonusAureus: 6250, totalAureus: 31250, paynowProductId: '588822632183369728' },
  { priceUsd: 500, baseAureus: 50000, bonusPct: 50, bonusAureus: 25000, totalAureus: 75000, paynowProductId: '588822644602707968' },
];

/** Legacy alias kept so older imports still compile. Maps to cosmetic rarity labels. */
export const COSMETIC_RANKS: string[] = (['COMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC'] as CosmeticRarity[]).map(
  (r) => COSMETIC_RARITIES[r].label
);

// ─────────────────────────────────────────────────────────────────────────────
// Currencies — the four Imperium currencies.
// ─────────────────────────────────────────────────────────────────────────────

/** The four currency keys. Shared by gamedata, the CurrencyGlyph SVG, and the chip. */
export type CurrencyKey = 'aureus' | 'denarius' | 'auctoritas' | 'civitas';

/** Metadata for the four Imperium currencies, used by balance cards. */
export interface CurrencyMeta {
  key: CurrencyKey;
  /**
   * Render with the shared <CurrencyGlyph/> SVG (design system §2/§5) instead of
   * emoji. Kept as a string for back-compat with code that reads `icon`, but new
   * UI should prefer the vector glyph via the `key`.
   */
  icon: string;
  name: string;
  description: string;
  /** Locked accent color per the design-system currency palette (01-DESIGN-SYSTEM §2). */
  accent: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  {
    key: 'denarius',
    icon: '◈',
    name: 'Denarius',
    description: 'Standard currency of daily trade across the empire.',
    accent: '#d4af37',
  },
  {
    key: 'auctoritas',
    icon: '⛁',
    name: 'Auctoritas',
    description: 'Influence and authority. Spend it on cosmetics and unlocks.',
    accent: '#c9a227',
  },
  {
    key: 'civitas',
    icon: '⎈',
    name: 'Civitas',
    description: 'Civic contribution. Funds your legion and weekly payouts.',
    accent: '#3e7cb1',
  },
  {
    key: 'aureus',
    icon: '✦',
    name: 'Aureus',
    description: 'Prestige gold coin. Used to buy crate keys and rare items.',
    accent: '#e8c563',
  },
];
