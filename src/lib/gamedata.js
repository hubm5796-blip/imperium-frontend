export const colors = {
  gold: '#d4a54f',
  dark: '#0f0e0c',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0908',
  white: '#ffffff',
  burgundy: '#8b3a3a',
};

export const RANKS = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  roman: String.fromCharCode(73 + Math.floor(i / 5)) + (i % 5 === 0 ? '' : 'V'.repeat((i % 5))),
  color: ['#888888', '#d4a54f', '#00bfff', '#ff6b9d', '#ffff00'][Math.floor(i / 5)]
}));

export function getRankInfo(rankId) {
  const idx = Math.min(rankId - 1, 24);
  const numeral = idx + 1;
  let roman = '';
  let num = numeral;
  const romanMap = [
    { value: 10, numeral: 'X' },
    { value: 9, numeral: 'IX' },
    { value: 5, numeral: 'V' },
    { value: 4, numeral: 'IV' },
    { value: 1, numeral: 'I' }
  ];
  romanMap.forEach(({ value, numeral: n }) => {
    while (num >= value) {
      roman += n;
      num -= value;
    }
  });
  return { id: rankId, roman, color: RANKS[idx].color };
}

export const COSMETICS = [
  'Golden Crown',
  'Laurel Wreath',
  'Imperial Cloak',
  'Centurion Helm',
  'Victory Laurels',
  'Senate Insignia',
  'Triumph Cape',
  'Legacy Aura',
];

export const ERAS = [
  { name: 'Early Republic', year: '509 BC', id: 0 },
  { name: 'Middle Republic', year: '300 BC', id: 1 },
  { name: 'Late Republic', year: '100 BC', id: 2 },
  { name: 'Imperial Era', year: '27 BC', id: 3 },
  { name: 'Late Empire', year: '400 AD', id: 4 },
  { name: 'Medieval', year: '1000 AD', id: 5 },
  { name: 'Renaissance', year: '1400 AD', id: 6 },
  { name: 'Ottoman', year: '1600 AD', id: 7 },
];

export const COSMETIC_RANKS = [
  { name: 'Servus', monthlyPrice: 0, permanentPrice: 0, cosmetics: 0, color: '#888888' },
  { name: 'Peregrinus', monthlyPrice: 4.99, permanentPrice: 14.99, cosmetics: 2, color: '#a0a0a0' },
  { name: 'Plebeian', monthlyPrice: 9.99, permanentPrice: 29.99, cosmetics: 3, color: '#b8b8b8' },
  { name: 'Libertus', monthlyPrice: 14.99, permanentPrice: 44.99, cosmetics: 4, color: '#d0d0d0' },
  { name: 'Eques', monthlyPrice: 19.99, permanentPrice: 59.99, cosmetics: 5, color: '#d4a54f' },
  { name: 'Patrician', monthlyPrice: 29.99, permanentPrice: 89.99, cosmetics: 10, color: '#e8b85e' },
  { name: 'Senator', monthlyPrice: 49.99, permanentPrice: 149.99, cosmetics: 20, color: '#ffd700' },
  { name: 'Imperator', monthlyPrice: 99.99, permanentPrice: 500, cosmetics: 'unlimited', color: '#ff6347' },
];

export const RARITY_TIERS = [
  { name: 'Vulgaris', rarity: 'Common', color: '#888888', rate: 0.25 },
  { name: 'Infrequens', rarity: 'Uncommon', color: '#4169e1', rate: 0.20 },
  { name: 'Rarus', rarity: 'Rare', color: '#32cd32', rate: 0.15 },
  { name: 'Eximius', rarity: 'Very Rare', color: '#ffa500', rate: 0.15 },
  { name: 'Singularis', rarity: 'Unique', color: '#d4a54f', rate: 0.12 },
  { name: 'Inusitatus', rarity: 'Extraordinary', color: '#ff1493', rate: 0.08 },
  { name: 'Divinus', rarity: 'Legendary', color: '#ff6347', rate: 0.05 },
];

export const FACTIONS = [
  { name: 'Imperial', description: 'Maintain order and power', color: '#d4a54f' },
  { name: 'Republican', description: 'Pursue balance and justice', color: '#00bfff' },
  { name: 'Merchant', description: 'Seek wealth and trade', color: '#90ee90' },
  { name: 'Underclass', description: 'Rise through rebellion', color: '#ff6b9d' },
];

export const ACHIEVEMENTS = [
  { name: 'First Steps', description: 'Reach Rank II', icon: '👟' },
  { name: 'Climber', description: 'Reach Rank X', icon: '⛰️' },
  { name: 'The Grind', description: 'Reach Rank XXV', icon: '💎' },
  { name: 'Prestige', description: 'Complete your first prestige', icon: '👑' },
  { name: 'Wealthy', description: 'Earn 1 billion Denarius', icon: '💰' },
  { name: 'Collector', description: 'Own 10 cosmetics', icon: '✨' },
  { name: 'Storyteller', description: 'Complete the story', icon: '📖' },
  { name: 'Miner', description: 'Activate 5 Imperium Miners', icon: '⛏️' },
];

export const MINES = [
  { id: 1, name: 'Quarry', minRank: 1, maxBlocks: 10000, payoutRate: 0.001 },
  { id: 2, name: 'Forge', minRank: 4, maxBlocks: 20000, payoutRate: 0.0005 },
  { id: 3, name: 'Gold Works', minRank: 7, maxBlocks: 30000, payoutRate: 0.00083 },
  { id: 4, name: 'Emerald Cavern', minRank: 10, maxBlocks: 40000, payoutRate: 0.0025 },
  { id: 5, name: 'Diamond Palace', minRank: 13, maxBlocks: 50000, payoutRate: 0.005 },
  { id: 6, name: 'Infernal Pit', minRank: 16, maxBlocks: 60000, payoutRate: 0.00583 },
  { id: 7, name: 'Obsidian Depths', minRank: 19, maxBlocks: 70000, payoutRate: 0.0114 },
  { id: 8, name: 'Omega Realm', minRank: 22, maxBlocks: 80000, payoutRate: 0.025 },
];
