'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useCart, type CartItemKind } from '@/context/CartContext';

/** Add-to-cart button for a one-off product (rank upgrade or Aureus pack).
 *  Everything on the store page funnels through the cart — the cart drawer
 *  owns the single 18+/Terms agreement checkbox and the actual checkout. */
export default function UpgradeButton({
  productId,
  tierId,
  tierName,
  priceUsd,
  kind = 'lifetime',
  icon,
  color,
  label = 'Buy',
}: {
  productId: string;
  tierId: string;
  tierName: string;
  priceUsd: number;
  kind?: CartItemKind;
  icon?: string;
  color?: string;
  label?: string;
}) {
  const { user } = useAuth();
  const { addItem, open } = useCart();
  const [error, setError] = useState<string | null>(null);

  function buy() {
    setError(null);
    if (!user) {
      window.location.href = '/login?redirect=/store';
      return;
    }
    addItem({ tierId, tierName, productId, kind, quantity: 1, priceUsd, icon, color });
    open();
  }

  return (
    <div className="upgrade-btn-wrap">
      <button type="button" className="btn btn-outline btn-sm" onClick={buy}>
        {label}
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
