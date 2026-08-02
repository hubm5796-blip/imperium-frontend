'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';
import type { DonorTier } from '@/lib/gamedata';

interface CheckoutResponse {
  url: string;
}

/** "Subscribe" + "Buy Lifetime" buttons for a single donor tier card. */
export default function BuyButtons({ tier }: { tier: DonorTier }) {
  const { user, isLinked, loginWithDiscord } = useAuth();
  const [pending, setPending] = useState<'monthly' | 'lifetime' | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function buy(kind: 'monthly' | 'lifetime') {
    setError(null);

    if (!user) {
      loginWithDiscord();
      return;
    }
    if (!isLinked) {
      window.location.href = '/dashboard/link?redirect=/store';
      return;
    }

    const productId =
      kind === 'monthly' ? tier.paynowSubscriptionProductId : tier.paynowLifetimeProductId;
    if (!productId) return;

    setPending(kind);
    try {
      const res = await apiFetch<CheckoutResponse>('/api/store/checkout', {
        method: 'POST',
        body: JSON.stringify({ productId, subscription: kind === 'monthly' }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
      setPending(null);
    }
  }

  return (
    <div className="buy-buttons">
      <button
        type="button"
        className="btn btn-gold btn-sm"
        onClick={() => void buy('monthly')}
        disabled={pending !== null}
      >
        {pending === 'monthly' ? 'Redirecting…' : 'Subscribe'}
      </button>
      <button
        type="button"
        className="btn btn-outline btn-sm"
        onClick={() => void buy('lifetime')}
        disabled={pending !== null}
      >
        {pending === 'lifetime' ? 'Redirecting…' : 'Buy Lifetime'}
      </button>
      {error ? <p className="buy-error">{error}</p> : null}
      <style jsx>{`
        .buy-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-top: 1rem;
        }
        .btn-sm {
          padding: 0.55rem 1rem;
          font-size: 0.85rem;
        }
        .buy-error {
          width: 100%;
          color: #fca5a5;
          font-size: 0.78rem;
          margin-top: 0.25rem;
        }
      `}</style>
    </div>
  );
}
