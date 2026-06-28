export const colors = {
  gold: '#d4a54f',
  dark: '#0f0e0c',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0908',
  white: '#ffffff',
  burgundy: '#8b3a3a',
};

export const RANKS = [
  { id: 1, name: 'Plebeian', roman: 'I', color: '#888888' },
  { id: 2, name: 'Citizen', roman: 'II', color: '#888888' },
  { id: 3, name: 'Patrician', roman: 'III', color: '#d4a54f' },
  { id: 4, name: 'Quaestor', roman: 'IV', color: '#d4a54f' },
  { id: 5, name: 'Aedile', roman: 'V', color: '#00bfff' },
  { id: 6, name: 'Praetor', roman: 'VI', color: '#00bfff' },
  { id: 7, name: 'Consul', roman: 'VII', color: '#ff6b9d' },
  { id: 8, name: 'Censor', roman: 'VIII', color: '#ff6b9d' },
  { id: 9, name: 'Tribune', roman: 'IX', color: '#ffff00' },
  { id: 10, name: 'Imperator', roman: 'X', color: '#ffff00' },
];

export function getRankInfo(rankId) {
  const rank = RANKS[Math.min(rankId - 1, RANKS.length - 1)];
  return rank || RANKS[0];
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
  { name: 'Early Republic', year: '509 BC' },
  { name: 'Middle Republic', year: '300 BC' },
  { name: 'Late Republic', year: '100 BC' },
  { name: 'Imperial Era', year: '27 BC' },
  { name: 'Late Empire', year: '400 AD' },
  { name: 'Medieval', year: '1000 AD' },
  { name: 'Renaissance', year: '1400 AD' },
  { name: 'Ottoman', year: '1600 AD' },
];
