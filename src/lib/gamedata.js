export const colors = {
  gold: '#d4a54f',
  dark: '#0f0e0c',
  cream: '#f5f1e8',
  charcoal: '#1a1917',
  darkCharcoal: '#0a0908',
  white: '#ffffff',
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
