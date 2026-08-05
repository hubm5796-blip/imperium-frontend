'use client';

import { useEffect, useState } from 'react';
import { formatPrice, getStoredCurrency, type CurrencyCode } from '@/lib/currency';

/** Renders a USD price, converted to the player's chosen display currency.
 *  Starts at USD (matches server render) and updates once mounted + on the
 *  CurrencySwitcher's 'currency-change' event, so the switcher actually
 *  affects prices shown across the store. */
export default function PriceTag({ usd, freeLabel = 'Free' }: { usd: number; freeLabel?: string }) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  useEffect(() => {
    setCurrency(getStoredCurrency());
    function onChange(e: Event) {
      setCurrency((e as CustomEvent<CurrencyCode>).detail);
    }
    window.addEventListener('currency-change', onChange);
    return () => window.removeEventListener('currency-change', onChange);
  }, []);

  if (usd <= 0) return <>{freeLabel}</>;
  return <>{formatPrice(usd, currency)}</>;
}
