/**
 * Currency display utility for the Imperium MC store.
 *
 * PayNow's Adaptive Currency feature (5 currencies: USD, GBP, EUR, CAD, AUD)
 * handles the actual conversion at checkout. This module provides display-only
 * approximate conversions on the store page so players see prices in their
 * local currency before clicking checkout.
 *
 * Exchange rates are approximate and updated periodically. PayNow uses live
 * rates at checkout, so the final amount may differ slightly.
 */

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  name: string;
  flag: string;
  /** Approximate rate from USD (e.g. 0.92 = $1 USD = EUR 0.92). Updated Aug 2025. */
  rate: number;
}

export const CURRENCIES: CurrencyInfo[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar', flag: 'USD', rate: 1.0 },
  { code: 'EUR', symbol: 'EUR', name: 'Euro', flag: 'EUR', rate: 0.92 },
  { code: 'GBP', symbol: 'GBP', name: 'British Pound', flag: 'GBP', rate: 0.79 },
  { code: 'CAD', symbol: 'CAD', name: 'Canadian Dollar', flag: 'CAD', rate: 1.37 },
  { code: 'AUD', symbol: 'AUD', name: 'Australian Dollar', flag: 'AUD', rate: 1.52 },
];

const CURRENCY_KEY = 'imperium-currency';

export function getStoredCurrency(): CurrencyCode {
  if (typeof window === 'undefined') return 'USD';
  try {
    return (localStorage.getItem(CURRENCY_KEY) as CurrencyCode) ?? 'USD';
  } catch {
    return 'USD';
  }
}

export function setStoredCurrency(code: CurrencyCode): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CURRENCY_KEY, code);
  } catch {
    // ignore
  }
}

/** Format a USD price in the target currency for display. */
export function formatPrice(usdPrice: number, currency: CurrencyCode): string {
  const info = CURRENCIES.find((c) => c.code === currency) ?? CURRENCIES[0];
  const converted = usdPrice * info.rate;
  if (currency === 'USD') {
    return `$${converted.toFixed(2)}`;
  }
  // For non-USD, show the currency code + amount for clarity
  return `${info.code} ${converted.toFixed(2)}`;
}

/** Get the currency symbol for a code. */
export function getCurrencySymbol(code: CurrencyCode): string {
  return CURRENCIES.find((c) => c.code === code)?.symbol ?? '$';
}
