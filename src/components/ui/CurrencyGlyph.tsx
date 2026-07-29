import { CurrencyKey } from '@/lib/gamedata';

/**
 * CurrencyGlyph — custom SVG currency marks (design system §2/§5).
 * Replaces the emoji salad (💰⛁⎈🪙) with crisp, platform-identical vector
 * shapes. The shapes are: a struck coin (Denarius), a stacked-talent (Auctoritas),
 * a civic helm-wheel (Civitas), and a premium star (Aureus).
 *
 * Rendered identically on web. For Discord (no SVG) the unicode fallback lives
 * in the backend embed config — the shapes match by design.
 */

const STROKE = 'currentColor';

export function CurrencyGlyph({
  currency,
  size = 18,
  className,
}: {
  currency: CurrencyKey;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: STROKE,
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (currency) {
    case 'denarius':
      // A struck coin with an inner ring + a radiate mark.
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
        </svg>
      );
    case 'auctoritas':
      // Stacked talents (authority/weight) — three horizontal bars in a frame.
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
          <path d="M6 6v12M18 6v12" />
          <circle cx="12" cy="9" r="1" fill={STROKE} stroke="none" />
          <circle cx="12" cy="15" r="1" fill={STROKE} stroke="none" />
        </svg>
      );
    case 'civitas':
      // A civic helm-wheel (citizenship).
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18" />
        </svg>
      );
    case 'aureus':
      // Premium star (use sparingly — Aureus is premium).
      return (
        <svg {...common}>
          <path
            d="M12 2.5l2.6 6.2 6.7.5-5.1 4.4 1.6 6.5L12 16.9 6.2 20.6l1.6-6.5L2.7 9.7l6.7-.5z"
            fill={STROKE}
            stroke="none"
          />
        </svg>
      );
    default:
      return null;
  }
}
