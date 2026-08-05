'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { apiFetch } from '@/lib/api';

interface CartCheckoutResponse {
  url: string;
}

/** Slide-out cart drawer with multi-item PayNow checkout. */
export default function CartDrawer() {
  const { items, count, subtotal, hasSubscription, isOpen, close, removeItem, updateQuantity, clear } = useCart();
  const { user } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  async function checkout() {
    setError(null);
    if (!user) {
      close();
      window.location.href = '/login?redirect=/store';
      return;
    }
    if (!agreed) {
      setError('Please confirm you are 18+ and agree to the Terms, EULA, and Refund Policy before checking out.');
      return;
    }
    setPending(true);
    try {
      const res = await apiFetch<CartCheckoutResponse>('/api/store/cart-checkout', {
        method: 'POST',
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            subscription: i.kind === 'monthly' && !i.giftRecipient,
            ...(i.giftRecipient ? { giftRecipient: i.giftRecipient } : {}),
          })),
        }),
      });
      window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
      setPending(false);
    }
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen ? <div className="cart-backdrop" onClick={close} aria-hidden /> : null}

      {/* Drawer */}
      <aside className={`cart-drawer${isOpen ? ' open' : ''}`} aria-label="Shopping cart" aria-hidden={!isOpen}>
        <div className="cart-header">
          <h2 className="cart-title">
            Your Cart{' '}
            {count > 0 ? <span className="cart-count">{count}</span> : null}
          </h2>
          <button type="button" className="cart-close" onClick={close} aria-label="Close cart">
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-text">Your cart is empty.</p>
            <Link href="/store" className="btn btn-outline btn-sm" onClick={close}>
              Browse the Store
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.key} className="cart-item">
                  <div className="cart-item-icon" style={{ borderColor: item.color ?? 'var(--border)' }}>
                    {item.icon ?? '◆'}
                  </div>
                  <div className="cart-item-body">
                    <div className="cart-item-name">
                      {item.tierName}
                      <span className={`cart-item-kind ${item.kind}`}>
                        {item.giftRecipient
                          ? `Gift → ${item.giftRecipient}`
                          : item.kind === 'monthly'
                            ? 'Monthly'
                            : item.kind === 'currency'
                              ? 'Aureus'
                              : 'Lifetime'}
                      </span>
                    </div>
                    <div className="cart-item-price">
                      ${(item.priceUsd * item.quantity).toFixed(2)}
                      {item.kind === 'monthly' && !item.giftRecipient ? '/mo' : ''}
                    </div>
                    <div className="cart-item-controls">
                      {item.kind === 'lifetime' && !item.giftRecipient ? (
                        <span className="qty-val qty-fixed" title="Permanent ranks are limited to one per account">
                          Qty 1
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            −
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            disabled={item.quantity >= 99}
                          >
                            +
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        className="cart-item-remove"
                        onClick={() => removeItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              {hasSubscription ? (
                <p className="cart-sub-note">
                  Your cart includes a subscription. It auto-renews monthly until you cancel from your{' '}
                  <Link href="/dashboard/subscription" target="_blank">dashboard</Link>.
                </p>
              ) : null}

              <div className="cart-subtotal">
                <span>Subtotal</span>
                <span className="cart-subtotal-amount">${subtotal.toFixed(2)}</span>
              </div>

              <label className="cart-agree">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>
                  I am 18+ and agree to the{' '}
                  <Link href="/legal/terms" target="_blank">Terms</Link>,{' '}
                  <Link href="/legal/eula" target="_blank">EULA</Link>,{' '}
                  <Link href="/legal/refunds" target="_blank">Refund Policy</Link>, and{' '}
                  <Link href="/legal/paynow" target="_blank">PayNow agreements</Link>.
                </span>
              </label>

              {error ? <p className="cart-error">{error}</p> : null}

              <button
                type="button"
                className="btn btn-gold cart-checkout-btn"
                onClick={() => void checkout()}
                disabled={pending}
              >
                {pending ? 'Redirecting to PayNow…' : `Checkout, $${subtotal.toFixed(2)}`}
              </button>
              <button type="button" className="cart-clear" onClick={clear}>
                Clear cart
              </button>
              <p className="cart-mor">
                Payments processed by PayNow Services, Inc. as merchant of record.
              </p>
            </div>
          </>
        )}
      </aside>

      <style jsx>{`
        .cart-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 998;
          backdrop-filter: blur(2px);
        }
        .cart-drawer {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: min(420px, 100vw);
          background: var(--bg-card, #111);
          border-left: 1px solid var(--border);
          z-index: 999;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: -8px 0 32px rgba(0, 0, 0, 0.5);
        }
        .cart-drawer.open {
          transform: translateX(0);
        }
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        .cart-title {
          font-size: 1.3rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .cart-count {
          background: var(--imperium-gold);
          color: #0a0a0a;
          font-size: 0.75rem;
          font-weight: 700;
          border-radius: 999px;
          padding: 0.15rem 0.55rem;
        }
        .cart-close {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 1.2rem;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
        }
        .cart-close:hover {
          color: var(--text);
        }
        .cart-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 2rem;
        }
        .cart-empty-text {
          color: var(--text-muted);
          font-size: 0.95rem;
        }
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 0.5rem 0;
        }
        .cart-item {
          display: flex;
          gap: 0.85rem;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border);
        }
        .cart-item-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          border: 1px solid var(--border);
          display: grid;
          place-items: center;
          font-size: 1.1rem;
          flex-shrink: 0;
        }
        .cart-item-body {
          flex: 1;
          min-width: 0;
        }
        .cart-item-name {
          font-weight: 700;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .cart-item-kind {
          font-size: 0.7rem;
          font-weight: 600;
          padding: 0.1rem 0.45rem;
          border-radius: 4px;
          background: rgba(212, 175, 55, 0.12);
          color: var(--imperium-gold);
        }
        .cart-item-kind.monthly {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
        }
        .cart-item-kind.currency {
          background: rgba(125, 249, 192, 0.15);
          color: #7df9c0;
        }
        .cart-item-price {
          font-size: 0.85rem;
          color: var(--text-muted);
          margin: 0.2rem 0 0.4rem;
        }
        .cart-item-controls {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }
        .qty-btn {
          width: 26px;
          height: 26px;
          border: 1px solid var(--border);
          background: transparent;
          color: var(--text);
          border-radius: 4px;
          cursor: pointer;
          font-size: 0.85rem;
          display: grid;
          place-items: center;
        }
        .qty-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .qty-val {
          min-width: 24px;
          text-align: center;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .qty-fixed {
          min-width: auto;
          color: var(--text-muted);
          font-weight: 500;
          cursor: help;
        }
        .cart-item-remove {
          background: none;
          border: none;
          color: #fca5a5;
          font-size: 0.75rem;
          cursor: pointer;
          margin-left: 0.5rem;
          text-decoration: underline;
        }
        .cart-footer {
          padding: 1.25rem 1.5rem;
          border-top: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }
        .cart-sub-note {
          font-size: 0.72rem;
          color: var(--text-muted);
          line-height: 1.5;
          margin: 0;
        }
        .cart-sub-note a {
          color: var(--imperium-gold);
          text-decoration: underline;
        }
        .cart-subtotal {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.05rem;
          font-weight: 700;
        }
        .cart-subtotal-amount {
          color: var(--imperium-gold);
          font-size: 1.2rem;
        }
        .cart-agree {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          font-size: 0.72rem;
          color: var(--text-muted);
          line-height: 1.5;
          cursor: pointer;
        }
        .cart-agree input {
          margin-top: 0.15rem;
          flex-shrink: 0;
          accent-color: var(--imperium-gold);
        }
        .cart-agree a {
          color: var(--imperium-gold);
          text-decoration: underline;
        }
        .cart-error {
          color: #fca5a5;
          font-size: 0.78rem;
          margin: 0;
        }
        .cart-checkout-btn {
          width: 100%;
          padding: 0.85rem;
          font-size: 1rem;
          font-weight: 700;
        }
        .cart-clear {
          background: none;
          border: none;
          color: var(--text-muted);
          font-size: 0.75rem;
          cursor: pointer;
          text-decoration: underline;
          align-self: center;
        }
        .cart-mor {
          font-size: 0.68rem;
          color: var(--text-muted);
          text-align: center;
          margin: 0;
        }
      `}</style>
    </>
  );
}
