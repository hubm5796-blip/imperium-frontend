'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import type { DonorTier } from '@/lib/gamedata';

/** Default Floodgate prefix for Bedrock players joining via Geyser. */
const BEDROCK_PREFIX = '.';

/** "Subscribe" + "Buy Lifetime" + "Gift" for a single donor tier card.
 *  All three just add the item to the cart and open it — the cart drawer
 *  owns the single 18+/Terms agreement checkbox and the actual checkout. */
export default function BuyButtons({ tier }: { tier: DonorTier }) {
  const { user } = useAuth();
  const { addItem, open } = useCart();
  const [error, setError] = useState<string | null>(null);

  const [giftOpen, setGiftOpen] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [platform, setPlatform] = useState<'java' | 'bedrock'>('java');

  function requireAuth(): boolean {
    if (!user) {
      // Send to login page (NOT Discord), user can choose webcode or Discord
      window.location.href = '/login?redirect=/store';
      return false;
    }
    return true;
  }

  /** Add a tier (monthly or lifetime) to the cart and open it. */
  function addToCart(kind: 'monthly' | 'lifetime') {
    setError(null);
    if (!requireAuth()) return;
    const productId = kind === 'monthly' ? tier.paynowSubscriptionProductId : tier.paynowLifetimeProductId;
    if (!productId) return;
    const priceUsd = kind === 'monthly' ? tier.monthlyUsd : tier.permanentUsd;
    addItem({
      tierId: tier.id,
      tierName: tier.name,
      productId,
      kind,
      quantity: 1,
      priceUsd,
      icon: tier.icon,
      color: tier.color,
    });
    open();
  }

  /** Add a lifetime gift for a named recipient to the cart and open it. */
  function addGiftToCart() {
    setError(null);
    if (!requireAuth()) return;
    const productId = tier.paynowLifetimeProductId;
    if (!productId) return;
    const typed = recipient.trim();
    if (!typed) {
      setError('Enter the recipient’s username.');
      return;
    }
    const recipientUsername =
      platform === 'bedrock' && !typed.startsWith(BEDROCK_PREFIX) ? `${BEDROCK_PREFIX}${typed}` : typed;
    addItem({
      tierId: tier.id,
      tierName: tier.name,
      productId,
      kind: 'lifetime',
      quantity: 1,
      priceUsd: tier.permanentUsd,
      giftRecipient: recipientUsername,
      icon: tier.icon,
      color: tier.color,
    });
    setGiftOpen(false);
    setRecipient('');
    open();
  }

  return (
    <div className="buy-buttons">
      <div className="buy-row">
        <button type="button" className="btn btn-gold btn-sm" onClick={() => addToCart('monthly')}>
          Subscribe
        </button>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => addToCart('lifetime')}>
          Buy Lifetime
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm btn-gift"
          onClick={() => setGiftOpen((v) => !v)}
          aria-expanded={giftOpen}
          aria-label="Gift this tier"
          title="Gift this tier"
        >
          🎁
        </button>
      </div>

      {giftOpen ? (
        <div className="gift-panel">
          <p className="gift-hint">
            Gift the lifetime rank to another player. If they play on Bedrock, choose{' '}
            <strong>Bedrock</strong> and we&apos;ll add the <code>{BEDROCK_PREFIX}</code> prefix for you
            &mdash; don&apos;t type it yourself.
          </p>
          <div className="gift-platform">
            <button
              type="button"
              className={`platform-btn${platform === 'java' ? ' active' : ''}`}
              onClick={() => setPlatform('java')}
            >
              Java
            </button>
            <button
              type="button"
              className={`platform-btn${platform === 'bedrock' ? ' active' : ''}`}
              onClick={() => setPlatform('bedrock')}
            >
              Bedrock
            </button>
          </div>
          <div className="gift-input-row">
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Recipient's username"
              maxLength={32}
              className="gift-input"
            />
            <button type="button" className="btn btn-gold btn-sm" onClick={addGiftToCart}>
              Add to Cart
            </button>
          </div>
          {platform === 'bedrock' && recipient.trim() ? (
            <p className="gift-preview">
              Will deliver to: <code>{recipient.trim().startsWith(BEDROCK_PREFIX) ? recipient.trim() : `${BEDROCK_PREFIX}${recipient.trim()}`}</code>
            </p>
          ) : null}
        </div>
      ) : null}

      {error ? <p className="buy-error">{error}</p> : null}
      <style jsx>{`
        .buy-buttons {
          margin-top: 1rem;
        }
        .buy-row {
          display: flex;
          flex-wrap: nowrap;
          gap: 0.5rem;
        }
        .btn-sm {
          flex: 1 1 auto;
          min-width: 0;
          padding: 0.55rem 0.7rem;
          font-size: 0.8rem;
          white-space: nowrap;
        }
        .btn-ghost {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .btn-gift {
          flex: 0 0 auto;
          padding: 0.55rem 0.7rem;
          font-size: 1rem;
          line-height: 1;
        }
        .buy-error {
          width: 100%;
          color: #fca5a5;
          font-size: 0.78rem;
          margin-top: 0.5rem;
        }
        .gift-panel {
          margin-top: 0.85rem;
          padding: 0.9rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md, 8px);
          background: var(--bg-card);
        }
        .gift-hint {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin: 0 0 0.65rem;
          line-height: 1.4;
        }
        .gift-platform {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 0.65rem;
        }
        .platform-btn {
          flex: 1;
          padding: 0.4rem 0.6rem;
          font-size: 0.8rem;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text-muted);
          cursor: pointer;
        }
        .platform-btn.active {
          border-color: var(--imperium-gold);
          color: var(--imperium-gold);
        }
        .gift-input-row {
          display: flex;
          gap: 0.5rem;
        }
        .gift-input {
          flex: 1;
          min-width: 0;
          padding: 0.5rem 0.7rem;
          font-size: 0.85rem;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: var(--bg-input, rgba(0, 0, 0, 0.2));
          color: var(--text);
        }
        .gift-preview {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0.5rem 0 0;
        }
      `}</style>
    </div>
  );
}
