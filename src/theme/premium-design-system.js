// Premium Rome-Themed Design System
// Professional, non-generic, human-crafted aesthetic

export const premiumColors = {
  // Core Rome palette - warm, luxurious, timeless
  gold: {
    50: '#fef9f0',
    100: '#fdf1e0',
    200: '#fae3c1',
    300: '#f7d5a2',
    400: '#eec16d',
    500: '#d4a54f', // Primary gold - warm, not bright
    600: '#c4933d',
    700: '#9d742e',
    800: '#7a5a24',
    900: '#5a421a',
  },
  // Deep burgundy - strength, prestige
  burgundy: {
    50: '#faf6f7',
    100: '#f5eded',
    200: '#e8d8dc',
    300: '#dbbcc5',
    400: '#c89aa8',
    500: '#8b3a50', // Primary burgundy - deep, sophisticated
    600: '#7d3247',
    700: '#6a283c',
    800: '#561e2f',
    900: '#451727',
  },
  // Charcoal - premium dark tone (not pure black)
  charcoal: {
    50: '#f9f8f7',
    100: '#f3f1ef',
    200: '#e8e4e0',
    300: '#ddd8d1',
    400: '#c9bdb5',
    500: '#8b8680',
    600: '#6b6560',
    700: '#504b47',
    800: '#3d3935',
    900: '#2c2926', // Deep charcoal - sophisticated dark
  },
  // Cream - elegant, readable background
  cream: {
    50: '#fefdfb',
    100: '#fdfbf7',
    200: '#faf5ed',
    300: '#f7efe5',
    400: '#f2e6d7',
    500: '#e8dcc8',
    600: '#d9cbb5',
    700: '#c4b5a0',
    800: '#ada08b',
    900: '#968b77',
  },
  // Accent - deep teal for CTAs (complements gold)
  accent: {
    50: '#f0faf9',
    100: '#e0f4f2',
    200: '#c1e8e5',
    300: '#a2dcd8',
    400: '#6dc4bb',
    500: '#4a9b8f', // Deep teal - premium, not generic
    600: '#3d8278',
    700: '#2f6561',
    800: '#22484a',
    900: '#1a3634',
  },
};

export const premiumTypography = {
  // Serif for headlines - Fraunces gives Rome prestige without being generic
  fonts: {
    serif: '"Fraunces", "Garamond", serif',
    sans: '"Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", "Monaco", monospace',
  },
  // Hierarchy that sells the vision
  scale: {
    // Hero/Page titles - commanding presence
    h1: {
      fontSize: 'clamp(2rem, 5vw, 3.5rem)',
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
      fontFamily: '"Fraunces", serif',
    },
    // Section titles - confidence without screaming
    h2: {
      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
      fontFamily: '"Fraunces", serif',
    },
    // Subsections - supporting the narrative
    h3: {
      fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
      fontWeight: 600,
      lineHeight: 1.3,
      fontFamily: '"Fraunces", serif',
    },
    // Body text - optimized for readability and luxury
    body: {
      fontSize: 'clamp(1rem, 1.1vw, 1.125rem)',
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '0.3px',
      fontFamily: '"Inter", sans-serif',
    },
    // Smaller text - still premium
    small: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.5,
      fontFamily: '"Inter", sans-serif',
    },
  },
};

export const premiumSpacing = {
  // Generous spacing = luxury
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
  '3xl': '6rem',
  '4xl': '8rem',
};

export const premiumShadows = {
  // Subtle, sophisticated shadows
  sm: '0 2px 4px rgba(0, 0, 0, 0.08)',
  md: '0 4px 12px rgba(0, 0, 0, 0.12)',
  lg: '0 8px 24px rgba(0, 0, 0, 0.15)',
  xl: '0 12px 32px rgba(0, 0, 0, 0.18)',
  // Gold accent shadows
  gold: '0 8px 24px rgba(212, 165, 79, 0.15)',
  // Inset shadows for depth
  inset: 'inset 0 1px 2px rgba(255, 255, 255, 0.1)',
};

export const premiumBorders = {
  // Delicate borders that complement, not dominate
  light: '1px solid rgba(212, 165, 79, 0.1)',
  medium: '1px solid rgba(212, 165, 79, 0.2)',
  gold: '2px solid rgba(212, 165, 79, 0.3)',
  accent: '1px solid rgba(74, 155, 143, 0.2)',
};

export const premiumRadius = {
  // Generous curves - premium feel
  sm: '0.375rem',
  md: '0.75rem',
  lg: '1.25rem',
  xl: '2rem',
  '2xl': '3rem',
};

// Component foundations
export const premiumComponents = {
  button: {
    primary: {
      bg: premiumColors.gold[500],
      text: premiumColors.charcoal[900],
      hover: premiumColors.gold[600],
      active: premiumColors.gold[700],
      shadow: premiumShadows.gold,
    },
    secondary: {
      bg: 'transparent',
      border: premiumBorders.gold,
      text: premiumColors.charcoal[900],
      hover: `rgba(212, 165, 79, 0.1)`,
    },
    ghost: {
      bg: 'transparent',
      text: premiumColors.charcoal[700],
      hover: `rgba(212, 165, 79, 0.05)`,
    },
  },
  card: {
    bg: 'rgba(255, 255, 255, 0.95)',
    border: premiumBorders.light,
    shadow: premiumShadows.md,
    backdrop: 'backdrop-blur(10px)',
  },
  input: {
    border: premiumBorders.light,
    focus: `2px solid ${premiumColors.accent[500]}`,
    bg: 'rgba(255, 255, 255, 0.98)',
    text: premiumColors.charcoal[900],
  },
};
