// Imperium Rome-themed design tokens (TypeScript port of theme.js).
// Color palette: gold / dark / charcoal / cream with Roman accents.

export interface ColorSet {
  [key: string]: string;
}

export const theme = {
  colors: {
    gold: '#d4af37',
    goldLight: '#e8c563',
    goldDark: '#b8923d',
    dark: '#0a0a0a',
    onyx: '#121212',
    charcoal: '#1a1917',
    darkCharcoal: '#0a0a0a',
    cream: '#f5f1e8',
    marble: '#f5f1e8',
    white: '#f5f1e8',
    blood: '#8b0000',
    bloodLight: '#a52a2a',
    burgundy: '#8b0000',
    teal: '#4ecdc4',
    text: {
      primary: '#f5f1e8',
      secondary: '#a89968',
      muted: '#6b6b5f',
    },
    border: 'rgba(212, 175, 55, 0.18)',
    borderLight: 'rgba(212, 175, 55, 0.4)',
    background: {
      primary: '#0a0a0a',
      secondary: '#1a1917',
      tertiary: '#0a0a0a',
    },
    status: {
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
  },
  fonts: {
    display: "'Cinzel', 'Times New Roman', serif",
    serif: "'Cinzel', 'Times New Roman', serif",
    sans: "'Inter', system-ui, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace",
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
  },
  shadows: {
    sm: '0 2px 4px rgba(0, 0, 0, 0.1)',
    md: '0 4px 8px rgba(0, 0, 0, 0.15)',
    lg: '0 8px 16px rgba(0, 0, 0, 0.2)',
    gold: '0 4px 12px rgba(212, 175, 55, 0.15)',
  },
  breakpoints: {
    mobile: 480,
    tablet: 768,
    desktop: 1024,
    wide: 1440,
  },
  transitions: {
    fast: '150ms ease-in-out',
    normal: '200ms ease-in-out',
    slow: '300ms ease-in-out',
  },
} as const;

export const getResponsiveValue = <T>(
  mobile: T,
  tablet: T,
  desktop: T
): T => {
  if (typeof window === 'undefined') return desktop;
  const width = window.innerWidth;
  if (width < theme.breakpoints.tablet) return mobile;
  if (width < theme.breakpoints.desktop) return tablet;
  return desktop;
};

export const styles = {
  pageContainer: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem 1.5rem',
  },
  card: {
    backgroundColor: theme.colors.background.secondary,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    boxShadow: theme.shadows.sm,
    transition: `all ${theme.transitions.normal}`,
  },
  cardHover: {
    border: `1px solid ${theme.colors.borderLight}`,
    boxShadow: theme.shadows.lg,
  },
  heading: {
    fontFamily: theme.fonts.serif,
    color: theme.colors.gold,
    fontWeight: 900,
    letterSpacing: '1px',
  },
  button: {
    border: 'none',
    borderRadius: theme.radius.md,
    fontWeight: 600,
    cursor: 'pointer',
    transition: `all ${theme.transitions.normal}`,
    fontSize: '0.875rem',
    padding: '0.75rem 1.5rem',
    minHeight: '44px',
  },
  input: {
    backgroundColor: theme.colors.background.tertiary,
    border: `1px solid ${theme.colors.border}`,
    color: theme.colors.text.primary,
    borderRadius: theme.radius.md,
    padding: '0.75rem 1rem',
    fontFamily: 'inherit',
    fontSize: '0.875rem',
    transition: `border ${theme.transitions.fast}`,
    outline: 'none',
    minHeight: '44px',
  },
  inputFocus: {
    border: `1px solid ${theme.colors.gold}`,
    boxShadow: `0 0 0 3px rgba(212, 175, 55, 0.1)`,
  },
} as const;
