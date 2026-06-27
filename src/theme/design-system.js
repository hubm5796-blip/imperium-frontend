// Imperium MC: Rome-Themed Design System
// Professional, sophisticated, Roman aesthetic

export const colors = {
  // Roman Gold - primary accent
  gold: {
    50: '#fef9f0',
    100: '#fef3e1',
    200: '#fce8c3',
    300: '#f9dca5',
    400: '#f4c870',
    500: '#D4AF37', // Primary
    600: '#c4962e',
    700: '#a37c25',
    800: '#82621c',
    900: '#614813',
  },

  // Roman Burgundy - secondary, authority
  burgundy: {
    50: '#fef5f7',
    100: '#fdeaef',
    200: '#fad5df',
    300: '#f6b8cc',
    400: '#f18aab',
    500: '#8B0000', // Deep burgundy
    600: '#7a0000',
    700: '#660000',
    800: '#4d0000',
    900: '#330000',
  },

  // Cream - backgrounds, light surfaces
  cream: {
    50: '#fffdfb',
    100: '#fef9f3',
    200: '#fef3e7',
    300: '#fde8d9',
    400: '#f9ddc5',
    500: '#F5E6D3',
    600: '#e8d4b8',
    700: '#d9bf9d',
    800: '#c9aa82',
    900: '#b99567',
  },

  // Charcoal - text, borders
  charcoal: {
    50: '#f7f7f7',
    100: '#efefef',
    200: '#dcdcdc',
    300: '#bfbfbf',
    400: '#7c7c7c',
    500: '#5a5a5a',
    600: '#4d4d4d',
    700: '#3d3d3d',
    800: '#2C2C2C', // Primary
    900: '#1a1a1a',
  },

  // Imperial Purple - admin only
  purple: {
    50: '#f9f7ff',
    100: '#f3f1fe',
    200: '#e8e4fd',
    300: '#dcd4fc',
    400: '#c9b7f9',
    500: '#4B0082', // Admin
    600: '#3d0069',
    700: '#310055',
    800: '#240041',
    900: '#17002d',
  },

  // Neutral palette
  neutral: {
    white: '#ffffff',
    black: '#000000',
    transparent: 'transparent',
  },

  // Semantic colors
  semantic: {
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
  },
};

export const typography = {
  fontFamily: {
    serif: '"Lora", "Cormorant Garamond", serif',
    sans: '"Inter", "Source Sans Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", "Courier New", monospace',
  },

  fontSize: {
    xs: ['12px', { lineHeight: '16px', letterSpacing: '0.3px' }],
    sm: ['14px', { lineHeight: '20px', letterSpacing: '0.25px' }],
    base: ['16px', { lineHeight: '24px', letterSpacing: '0px' }],
    lg: ['18px', { lineHeight: '28px', letterSpacing: '0px' }],
    xl: ['20px', { lineHeight: '28px', letterSpacing: '-0.4px' }],
    '2xl': ['24px', { lineHeight: '32px', letterSpacing: '-0.6px' }],
    '3xl': ['30px', { lineHeight: '36px', letterSpacing: '-0.8px' }],
    '4xl': ['36px', { lineHeight: '44px', letterSpacing: '-1px' }],
    '5xl': ['48px', { lineHeight: '56px', letterSpacing: '-1.2px' }],
    '6xl': ['60px', { lineHeight: '72px', letterSpacing: '-1.5px' }],
  },

  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
};

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
};

export const borderRadius = {
  none: '0',
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  full: '9999px',
};

export const shadows = {
  none: 'none',
  sm: '0 1px 2px 0 rgba(44, 44, 44, 0.05)',
  md: '0 4px 6px -1px rgba(44, 44, 44, 0.1), 0 2px 4px -1px rgba(44, 44, 44, 0.06)',
  lg: '0 10px 15px -3px rgba(44, 44, 44, 0.1), 0 4px 6px -2px rgba(44, 44, 44, 0.05)',
  xl: '0 20px 25px -5px rgba(44, 44, 44, 0.1), 0 10px 10px -5px rgba(44, 44, 44, 0.04)',
  '2xl': '0 25px 50px -12px rgba(44, 44, 44, 0.15)',
};

export const breakpoints = {
  xs: '0px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const zIndex = {
  hide: '-1',
  auto: 'auto',
  base: '0',
  dropdown: '1000',
  sticky: '1020',
  fixed: '1030',
  modalBackdrop: '1040',
  modal: '1050',
  popover: '1060',
  tooltip: '1070',
};

// Component-specific tokens
export const components = {
  button: {
    height: '40px',
    paddingX: '16px',
    fontSize: '14px',
    borderRadius: '6px',
    fontWeight: 600,
    transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
  },

  card: {
    borderRadius: '8px',
    borderColor: 'rgba(212, 175, 55, 0.1)',
    borderWidth: '1px',
    padding: '16px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  },

  input: {
    height: '40px',
    paddingX: '12px',
    fontSize: '14px',
    borderRadius: '6px',
    borderColor: 'rgba(44, 44, 44, 0.2)',
    transition: 'all 0.2s ease',
  },

  leaderboard: {
    rowHeight: '48px',
    rowBorderBottom: '1px solid rgba(212, 175, 55, 0.05)',
    headerBackground: 'rgba(212, 175, 55, 0.08)',
    hoverBackground: 'rgba(212, 175, 55, 0.04)',
  },
};

export const animation = {
  springPhysics: 'spring(100, 20)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  duration: {
    fast: '150ms',
    base: '250ms',
    slow: '350ms',
    slower: '500ms',
  },
};

// Role-based color mappings
export const roleColors = {
  player: colors.charcoal[500],
  staff: colors.burgundy[500],
  admin: colors.purple[500],
  owner: colors.gold[500],
};

// Rank progression colors (Roman hierarchy)
export const rankProgression = {
  slave: colors.charcoal[500],
  plebeian: colors.cream[600],
  patrician: colors.gold[400],
  senator: colors.burgundy[500],
  emperor: colors.purple[500],
};
