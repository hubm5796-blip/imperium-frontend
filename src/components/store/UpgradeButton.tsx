'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';

interface CheckoutResponse {
  url: string;
}

/** One-off checkout button for a lifetime rank-upgrade product (pay the
 *  difference between two lifetime tiers). Not a subscription purchase. */
export default function UpgradeButton({ productId, label = 'Upgrade' }: { productId: string; label?: string }) {
  const { user } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buy() {
    setError(null);
    if (!user) {
      window.location.href = '/login?redirect=/store';
      return;
    }
    setPending(true);
    try {
      const res = await apiFetch<CheckoutResponse>('/api/store/checkout', {
        method: 'POST',
        body: JSON.stringify({ productId, subscription: false }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
      setPending(false);
    }
  }

  return (
    <div className="upgrade-btn-wrap">
      <button type="button" className="btn btn-outline btn-sm" onClick={() => void buy()} disabled={pending}>
        {pending ? 'Redirecting…' : label}
      </button>
      {error ? <p className="upgrade-error">{error}</p> : null}
      <style jsx>{`
        .upgrade-btn-wrap {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
        }
        .upgrade-error {
          color: #fca5a5;
          font-size: 0.72rem;
          max-width: 160px;
          text-align: right;
        }
      `}</style>
    </div>
  );
}
