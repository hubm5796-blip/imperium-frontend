/**
 * Currency display utility for the Imperium MC store.
 *
 * PayNow's Adaptive Currency handles the actual conversion at checkout for
 * USD, EUR, GBP, CAD, AUD. This module provides display-only approximate
 * conversions for 20+ world currencies so players see prices in their local
 * currency before clicking checkout. PayNow processes the actual payment.
 *
 * Exchange rates are approximate and updated periodically. PayNow uses live
 * rates at checkout, so the final amount may differ slightly.
 */

export type CurrencyCode =
  | 'USD' | 'EUR' | 'GBP' | 'CAD' | 'AUD'
  | 'JPY' | 'KRW' | 'BRL' | 'INR' | 'CNY'
  | 'RUB' | 'TRY' | 'IDR' | 'THB' | 'VND'
  | 'PLN' | 'SEK' | 'MXN' | 'ZAR' | 'PHP'
  | 'MYR' | 'SGD' | 'NZD' | 'CHF' | 'NOK'
  | 'DKK' | 'CZK' | 'HUF' | 'AED' | 'SAR';

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  /** Approximate rate from USD (e.g. 0.92 = $1 USD = EUR 0.92). Updated Aug 2025. */
  rate: number;
  /** How many decimal places to show. */
  decimals: number;
}

export const CURRENCIES: CurrencyInfo[] = [
  // PayNow-supported display currencies (checkout converts at live rates)
  { code: 'USD', name: 'US Dollar', rate: 1.0, decimals: 2 },
  { code: 'EUR', name: 'Euro', rate: 0.92, decimals: 2 },
  { code: 'GBP', name: 'British Pound', rate: 0.79, decimals: 2 },
  { code: 'CAD', name: 'Canadian Dollar', rate: 1.37, decimals: 2 },
  { code: 'AUD', name: 'Australian Dollar', rate: 1.52, decimals: 2 },
  // Extended display currencies (approximate, PayNow processes in USD at checkout)
  { code: 'JPY', name: 'Japanese Yen', rate: 157.0, decimals: 0 },
  { code: 'KRW', name: 'South Korean Won', rate: 1380.0, decimals: 0 },
  { code: 'BRL', name: 'Brazilian Real', rate: 5.15, decimals: 2 },
  { code: 'INR', name: 'Indian Rupee', rate: 83.5, decimals: 0 },
  { code: 'CNY', name: 'Chinese Yuan', rate: 7.25, decimals: 2 },
  { code: 'RUB', name: 'Russian Ruble', rate: 92.0, decimals: 0 },
  { code: 'TRY', name: 'Turkish Lira', rate: 33.5, decimals: 2 },
  { code: 'IDR', name: 'Indonesian Rupiah', rate: 16200.0, decimals: 0 },
  { code: 'THB', name: 'Thai Baht', rate: 36.5, decimals: 2 },
  { code: 'VND', name: 'Vietnamese Dong', rate: 25500.0, decimals: 0 },
  { code: 'PLN', name: 'Polish Zloty', rate: 3.95, decimals: 2 },
  { code: 'SEK', name: 'Swedish Krona', rate: 10.6, decimals: 2 },
  { code: 'MXN', name: 'Mexican Peso', rate: 18.5, decimals: 2 },
  { code: 'ZAR', name: 'South African Rand', rate: 18.8, decimals: 2 },
  { code: 'PHP', name: 'Philippine Peso', rate: 58.5, decimals: 2 },
  { code: 'MYR', name: 'Malaysian Ringgit', rate: 4.7, decimals: 2 },
  { code: 'SGD', name: 'Singapore Dollar', rate: 1.35, decimals: 2 },
  { code: 'NZD', name: 'New Zealand Dollar', rate: 1.65, decimals: 2 },
  { code: 'CHF', name: 'Swiss Franc', rate: 0.89, decimals: 2 },
  { code: 'NOK', name: 'Norwegian Krone', rate: 10.8, decimals: 2 },
  { code: 'DKK', name: 'Danish Krone', rate: 6.85, decimals: 2 },
  { code: 'CZK', name: 'Czech Koruna', rate: 23.2, decimals: 0 },
  { code: 'HUF', name: 'Hungarian Forint', rate: 360.0, decimals: 0 },
  { code: 'AED', name: 'UAE Dirham', rate: 3.67, decimals: 2 },
  { code: 'SAR', name: 'Saudi Riyal', rate: 3.75, decimals: 2 },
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
  return `${info.code} ${converted.toLocaleString('en-US', { minimumFractionDigits: info.decimals, maximumFractionDigits: info.decimals })}`;
}
