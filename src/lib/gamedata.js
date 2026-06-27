export const RANKS = [
  { id: 1, name: 'Slave', roman: 'Servus', color: '#8b8b8b' },
  { id: 2, name: 'Serf', roman: 'Colonus', color: '#a89e94' },
  { id: 3, name: 'Plebeian', roman: 'Plebs', color: '#b8a8a0' },
  { id: 4, name: 'Merchant', roman: 'Negotiator', color: '#c2b8aa' },
  { id: 5, name: 'Craftsman', roman: 'Artifex', color: '#d4a54f' },
  { id: 6, name: 'Legionary', roman: 'Legionarius', color: '#e8c77e' },
  { id: 7, name: 'Centurion', roman: 'Centurio', color: '#d4a54f' },
  { id: 8, name: 'Tribune', roman: 'Tribunus', color: '#f0d897' },
  { id: 9, name: 'Praetor', roman: 'Praetor', color: '#e8c77e' },
  { id: 10, name: 'Consul', roman: 'Consul', color: '#d4a54f' },
  { id: 11, name: 'Censor', roman: 'Censor', color: '#c9b037' },
  { id: 12, name: 'Quaestor', roman: 'Quaestor', color: '#bf9f2b' },
  { id: 13, name: 'Aedile', roman: 'Aedilis', color: '#b5891f' },
  { id: 14, name: 'Senator', roman: 'Senator', color: '#ab7313' },
  { id: 15, name: 'Patrician', roman: 'Patricius', color: '#8b3a50' },
  { id: 16, name: 'Equite', roman: 'Equites', color: '#7d2f47' },
  { id: 17, name: 'Optimat', roman: 'Optimates', color: '#6f253e' },
  { id: 18, name: 'Triumvir', roman: 'Triumvir', color: '#612135' },
  { id: 19, name: 'Imperator', roman: 'Imperator', color: '#4a9b8f' },
  { id: 20, name: 'Augustus', roman: 'Augustus', color: '#3a8b7f' },
  { id: 21, name: 'Divus', roman: 'Divus', color: '#2a7b6f' },
  { id: 22, name: 'Pontifex', roman: 'Pontifex Maximus', color: '#1a6b5f' },
  { id: 23, name: 'Princeps', roman: 'Princeps', color: '#0a5b4f' },
  { id: 24, name: 'Deus', roman: 'Deus', color: '#d4a54f' },
  { id: 25, name: 'Imperium', roman: 'Imperium Aeternum', color: '#8b5a2b' },
];

export const ERAS = [
  { id: 0, name: 'Republic', year: '509 BCE - 27 BCE' },
  { id: 1, name: 'Augustan Age', year: '27 BCE - 14 CE' },
  { id: 2, name: 'Julio-Claudian', year: '14 - 68 CE' },
  { id: 3, name: 'Flavian', year: '69 - 96 CE' },
  { id: 4, name: 'Antonine', year: '96 - 180 CE' },
  { id: 5, name: 'Severan', year: '193 - 235 CE' },
  { id: 6, name: 'Byzantine', year: '330 - 1453 CE' },
  { id: 7, name: 'Ottoman', year: '1299 - 1922 CE' },
];

export const COSMETICS = [
  'Imperial Crown',
  'Laurel Wreath',
  'Purple Toga',
  'Golden Armor',
  'Centurion Helmet',
  'Senator Robes',
  'Patrician Cloak',
];

export const getRankInfo = (rankId) => {
  return RANKS.find(r => r.id === rankId) || RANKS[0];
};

export const getEraInfo = (eraId) => {
  return ERAS[eraId] || ERAS[0];
};

export const colors = {
  gold: '#d4a54f',
  charcoal: '#2c2926',
  cream: '#f5f1e8',
  burgundy: '#8b3a50',
  teal: '#4a9b8f',
  darkCharcoal: '#1a1917',
  white: '#ffffff',
  error: '#ef4444',
  success: '#10b981',
};
