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

/** Convert an integer (1..25+) to its Roman numeral representation. */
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

// Tier colors cycle through the Imperium palette across the five tiers of five.
const TIER_COLORS = ['#9a9a9a', '#d4af37', '#e8c563', '#a52a2a', '#f5f1e8'];
export const RANKS: RankInfo[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  roman: toRoman(i + 1),
  color: TIER_COLORS[Math.floor(i / 5)],
}));

export function getRankInfo(rankId: number): RankInfo {
  const idx = Math.min(rankId - 1, 24);
  const numeral = idx + 1;
  return { id: rankId, roman: toRoman(numeral), color: RANKS[idx]?.color ?? '#d4af37' };
}

export interface RankTier {
  name: string;
  color: string;
}

/** The five progression tiers; each tier spans 5 ranks. */
export const RANK_TIERS: RankTier[] = [
  { name: 'Plebeian', color: '#9a9a9a' },
  { name: 'Equestrian', color: '#d4af37' },
  { name: 'Patrician', color: '#e8c563' },
  { name: 'Senator', color: '#a52a2a' },
  { name: 'Imperial', color: '#f5f1e8' },
];

/** A title for every rank 1..25, ascending from slave to emperor. */
export const RANK_TITLES: string[] = [
  'Slave',
  'Servus',
  'Captivus',
  'Colonus',
  'Plebeian',
  'Aedile',
  'Tribune',
  'Quaestor',
  'Aedile Major',
  'Equestrian',
  'Praetor',
  'Propraetor',
  'Legate',
  'Consul',
  'Patrician',
  'Censor',
  'Pontifex',
  'Proconsul',
  'Senator',
  'Nobilis',
  'Imperator',
  'Caesar',
  'Augustus',
  'Divi Filius',
  'Emperor',
];

export interface ProgressionRank {
  id: number;
  roman: string;
  title: string;
  tier: RankTier;
  /** approximate grind hours to reach this rank */
  hours: number;
}

/** Full 25-rank progression ladder, Plebeian tier to Emperor. */
export const PROGRESSION: ProgressionRank[] = RANK_TITLES.map((title, i) => ({
  id: i + 1,
  roman: toRoman(i + 1),
  title,
  tier: RANK_TIERS[Math.floor(i / 5)],
  hours: Math.round((i + 1) ** 1.6 * 2),
}));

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
