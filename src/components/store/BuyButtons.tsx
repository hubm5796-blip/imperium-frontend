'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { apiFetch } from '@/lib/api';
import type { DonorTier } from '@/lib/gamedata';

interface CheckoutResponse {
  url: string;
}

/** Default Floodgate prefix for Bedrock players joining via Geyser. */
const BEDROCK_PREFIX = '.';

/** "Subscribe" + "Buy Lifetime" + "Gift" + "Add to Cart" for a single donor tier card. */
export default function BuyButtons({ tier }: { tier: DonorTier }) {
  const { user } = useAuth();
  const { addItem } = useCart();
  const [pending, setPending] = useState<'monthly' | 'lifetime' | 'gift' | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [giftOpen, setGiftOpen] = useState(false);
  const [recipient, setRecipient] = useState('');
  const [platform, setPlatform] = useState<'java' | 'bedrock'>('java');

  // Checkout agreement — user must confirm 18+ and agree to terms before we redirect to PayNow.
  const [agreed, setAgreed] = useState(false);

  function requireAuth(): boolean {
    if (!user) {
      // Send to login page (NOT Discord) — user can choose webcode or Discord
      window.location.href = '/login?redirect=/store';
      return false;
    }
    return true;
  }

  function requireAgreement(): boolean {
    if (!agreed) {
      setError('Please confirm you are 18+ and agree to the Terms, EULA, and Refund Policy.');
      return false;
    }
    return true;
  }

  /** Add a tier (monthly or lifetime) to the cart for self-purchase. */
  function addToCart(kind: 'monthly' | 'lifetime') {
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
    setError(null);
  }

  /** Add a lifetime gift for a named recipient to the cart. */
  function addGiftToCart() {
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
    setError(null);
  }

  async function buy(kind: 'monthly' | 'lifetime') {
    setError(null);
    if (!requireAuth()) return;
    if (!requireAgreement()) return;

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

  async function sendGift() {
    setError(null);
    if (!requireAuth()) return;
    if (!requireAgreement()) return;

    const productId = tier.paynowLifetimeProductId;
    if (!productId) return;

    const typed = recipient.trim();
    if (!typed) {
      setError('Enter the recipient’s username.');
      return;
    }
    const recipientUsername =
      platform === 'bedrock' && !typed.startsWith(BEDROCK_PREFIX) ? `${BEDROCK_PREFIX}${typed}` : typed;

    setPending('gift');
    try {
      const res = await apiFetch<CheckoutResponse>('/api/store/gift-checkout', {
        method: 'POST',
        body: JSON.stringify({ productId, recipientUsername }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gift checkout failed. Please try again.');
      setPending(null);
    }
  }

  return (
    <div className="buy-buttons">
      <div className="buy-row">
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
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => setGiftOpen((v) => !v)}
          disabled={pending !== null}
          aria-expanded={giftOpen}
        >
          Gift
        </button>
      </div>

      {/* Add to cart — for multi-item checkout */}
      <div className="cart-row">
        <button
          type="button"
          className="btn btn-ghost btn-sm cart-add-btn"
          onClick={() => addToCart('monthly')}
        >
          + Monthly to Cart
        </button>
        <button
          type="button"
          className="btn btn-ghost btn-sm cart-add-btn"
          onClick={() => addToCart('lifetime')}
        >
          + Lifetime to Cart
        </button>
      </div>

      {/* Checkout agreement — required before any purchase */}
      <label className="checkout-agree">
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        <span>
          I am 18 or older and agree to the{' '}
          <Link href="/legal/terms" target="_blank">Terms</Link>,{' '}
          <Link href="/legal/eula" target="_blank">EULA</Link>, and{' '}
          <Link href="/legal/refunds" target="_blank">Refund Policy</Link>. Payments are processed by
          PayNow as merchant of record; the{' '}
          <Link href="/legal/paynow" target="_blank">PayNow agreements</Link> also apply.
        </span>
      </label>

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
            <button
              type="button"
              className="btn btn-gold btn-sm"
              onClick={() => void sendGift()}
              disabled={pending !== null}
            >
              {pending === 'gift' ? 'Redirecting…' : 'Buy Now'}
            </button>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm gift-cart-btn"
            onClick={() => addGiftToCart()}
          >
            + Add Gift to Cart
          </button>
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
          flex-wrap: wrap;
          gap: 0.6rem;
        }
        .btn-sm {
          padding: 0.55rem 1rem;
          font-size: 0.85rem;
        }
        .btn-ghost {
          background: transparent;
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .cart-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }
        .cart-add-btn {
          font-size: 0.78rem;
          opacity: 0.75;
          transition: opacity 0.2s;
        }
        .cart-add-btn:hover {
          opacity: 1;
          border-color: var(--imperium-gold);
          color: var(--imperium-gold);
        }
        .gift-cart-btn {
          margin-top: 0.5rem;
          width: 100%;
          font-size: 0.78rem;
          opacity: 0.75;
        }
        .gift-cart-btn:hover {
          opacity: 1;
          border-color: var(--imperium-gold);
          color: var(--imperium-gold);
        }
        .checkout-agree {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          margin-top: 0.75rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          line-height: 1.5;
          cursor: pointer;
        }
        .checkout-agree input {
          margin-top: 0.15rem;
          flex-shrink: 0;
          accent-color: var(--imperium-gold);
        }
        .checkout-agree a {
          color: var(--imperium-gold);
          text-decoration: underline;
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
