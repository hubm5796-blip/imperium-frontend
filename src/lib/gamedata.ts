// Game data helpers (TypeScript port of gamedata.js).

export const colors = {
  gold: '#d4af37',
  dark: '#0a0a0a',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0a0a',
  white: '#ffffff',
  burgundy: '#8b0000',
} as const;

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
  /** Social class for this rank, e.g. "Legionary". */
  title: string;
  /** Badge / accent color for this rank. */
  color: string;
  /** Mining focus that defines the grind for this rank, e.g. "Iron / Gold". */
  focus: string;
  /** Approximate grind hours to reach this rank. */
  hours: number;
  /** Compatibility alias: { name: title, color }. */
  tier: RankTier;
}

/**
 * The Imperium launch ladder: exactly 10 ranks (I–X), ascending from
 * Plebeian to Imperator. Each rank has its own badge color (themed to the
 * Minecraft material that defines its grind) and a mining focus.
 */
export const PROGRESSION: ProgressionRank[] = [
  { id: 1, roman: 'I', title: 'Plebeian', color: '#9aa0a6', focus: 'Stone / Cobblestone', hours: 0 },
  { id: 2, roman: 'II', title: 'Citizen', color: '#cfcfcf', focus: 'Coal / Iron', hours: 3 },
  { id: 3, roman: 'III', title: 'Legionary', color: '#d7a878', focus: 'Iron / Gold', hours: 7 },
  { id: 4, roman: 'IV', title: 'Centurion', color: '#e8c563', focus: 'Gold / Redstone', hours: 13 },
  { id: 5, roman: 'V', title: 'Tribune', color: '#e0533a', focus: 'Redstone / Lapis', hours: 20 },
  { id: 6, roman: 'VI', title: 'Praetor', color: '#3f74c4', focus: 'Lapis / Emerald', hours: 30 },
  { id: 7, roman: 'VII', title: 'Consul', color: '#17b978', focus: 'Emerald / Diamond', hours: 42 },
  { id: 8, roman: 'VIII', title: 'Proconsul', color: '#4adede', focus: 'Diamond / Netherite', hours: 56 },
  { id: 9, roman: 'IX', title: 'Senator', color: '#8a6a4a', focus: 'Netherite / Ancient Debris', hours: 72 },
  { id: 10, roman: 'X', title: 'Imperator', color: '#f5e1a4', focus: 'All blocks (end game)', hours: 90 },
].map((r) => ({
  ...r,
  tier: { name: r.title, color: r.color },
}));

/** Convenience flat list of { id, roman, color } used by quick lookups. */
export const RANKS: RankInfo[] = PROGRESSION.map((r) => ({
  id: r.id,
  roman: r.roman,
  color: r.color,
}));

/** Total number of launch ranks. */
export const RANK_COUNT = PROGRESSION.length;

/** The distinct social classes — one per rank — for legends/chips. */
export const RANK_TIERS: RankTier[] = PROGRESSION.map((r) => r.tier);

/** Resolve a rank id (1-based) to its info, clamped to the launch ladder. */
export function getRankInfo(rankId: number): RankInfo {
  const idx = Math.min(Math.max(rankId - 1, 0), RANKS.length - 1);
  const rank = RANKS[idx];
  return { id: rank.id, roman: rank.roman, color: rank.color };
}

export const COSMETICS: string[] = [
  'Golden Crown',
  'Laurel Wreath',
  'Imperial Cloak',
  'Centurion Helm',
  'Victory Laurels',
  'Senate Insignia',
  'Triumph Cape',
  'Legacy Aura',
];

export interface Era {
  name: string;
  year: string;
  id: number;
}

export const ERAS: Era[] = [
  { name: 'Early Republic', year: '509 BC', id: 0 },
  { name: 'Middle Republic', year: '300 BC', id: 1 },
  { name: 'Late Republic', year: '100 BC', id: 2 },
  { name: 'Imperial Era', year: '27 BC', id: 3 },
  { name: 'Late Empire', year: '400 AD', id: 4 },
  { name: 'Medieval', year: '1000 AD', id: 5 },
  { name: 'Renaissance', year: '1400 AD', id: 6 },
  { name: 'Ottoman', year: '1600 AD', id: 7 },
];

export const COSMETIC_RANKS: string[] = [
  'Vulgaris',
  'Infrequens',
  'Rarus',
  'Eximius',
  'Singularis',
  'Inusitatus',
  'Divinus',
];

/** Metadata for the four Imperium currencies, used by balance cards. */
export interface CurrencyMeta {
  key: 'aureus' | 'denarius' | 'auctoritas' | 'civitas';
  icon: string;
  name: string;
  description: string;
  accent: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  {
    key: 'aureus',
    icon: '🪙',
    name: 'Aureus',
    description: 'Prestige gold coin. Earned through milestones and rare feats.',
    accent: '#d4a54f',
  },
  {
    key: 'denarius',
    icon: '💰',
    name: 'Denarius',
    description: 'Standard currency of daily trade across the empire.',
    accent: '#e8c563',
  },
  {
    key: 'auctoritas',
    icon: '⛁',
    name: 'Auctoritas',
    description: 'Influence and authority. Wielded by senators and generals.',
    accent: '#8b0000',
  },
  {
    key: 'civitas',
    icon: '⎈',
    name: 'Civitas',
    description: 'Civic contribution. Earned by helping your fellow citizens.',
    accent: '#4ecdc4',
  },
];
