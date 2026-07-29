import { CurrencyGlyph } from './CurrencyGlyph';
import { CURRENCIES } from '@/lib/gamedata';

/**
 * CurrencyChip — glyph + amount, currency-color glyph, monospace numerals
 * (design system §6). Replaces the ad-hoc balance tiles. One consistent shape
 * everywhere a currency amount is shown.
 */
export function CurrencyChip({
  currency,
  amount,
  showName = false,
  className,
}: {
  currency: Parameters<typeof CurrencyGlyph>[0]['currency'];
  amount: string | number;
  showName?: boolean;
  className?: string;
}) {
  const meta = CURRENCIES.find((c) => c.key === currency);
  return (
    <span className={['currency-chip', `cc-${currency}`, className].filter(Boolean).join(' ')}>
      <CurrencyGlyph currency={currency} size={16} />
      <span className="currency-chip-amount">{formatAmount(amount)}</span>
      {showName && meta ? <span className="currency-chip-name">{meta.name}</span> : null}
    </span>
  );
}

function formatAmount(amount: string | number): string {
  const n = typeof amount === 'number' ? amount : Number(amount);
  if (!Number.isFinite(n)) return String(amount);
  return n.toLocaleString('en-US');
}
