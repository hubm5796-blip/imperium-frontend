// Game data helpers (TypeScript port of gamedata.js).

export const colors = {
  gold: '#d4a54f',
  dark: '#0f0e0c',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0908',
  white: '#ffffff',
  burgundy: '#8b3a3a',
} as const;

export interface RankInfo {
  id: number;
  roman: string;
  color: string;
}

export const RANKS: RankInfo[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  roman: String.fromCharCode(73 + Math.floor(i / 5)) + (i % 5 === 0 ? '' : 'V'.repeat(i % 5)),
  color: ['#888888', '#d4a54f', '#00bfff', '#ff6b9d', '#ffff00'][Math.floor(i / 5)],
}));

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

export function getRankInfo(rankId: number): RankInfo {
  const idx = Math.min(rankId - 1, 24);
  const numeral = idx + 1;
  return { id: rankId, roman: toRoman(numeral), color: RANKS[idx]?.color ?? '#d4a54f' };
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
    accent: '#8b3a50',
  },
  {
    key: 'civitas',
    icon: '⎈',
    name: 'Civitas',
    description: 'Civic contribution. Earned by helping your fellow citizens.',
    accent: '#4ecdc4',
  },
];
