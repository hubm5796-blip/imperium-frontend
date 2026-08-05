'use client';

import { useEffect, useState } from 'react';
import { CURRENCIES, type CurrencyCode, getStoredCurrency, setStoredCurrency } from '@/lib/currency';

/**
 * Display-only currency switcher for the store page.
 * PayNow's Adaptive Currency handles the real conversion at checkout.
 * This shows approximate prices in the player's preferred currency.
 */
export default function CurrencySwitcher() {
  const [current, setCurrent] = useState<CurrencyCode>('USD');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setCurrent(getStoredCurrency());
  }, []);

  function select(code: CurrencyCode) {
    setCurrent(code);
    setStoredCurrency(code);
    setOpen(false);
    window.dispatchEvent(new CustomEvent('currency-change', { detail: code }));
  }

  const currentInfo = CURRENCIES.find((c) => c.code === current) ?? CURRENCIES[0];

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.45rem 0.8rem',
          fontSize: '0.8rem',
          fontFamily: 'inherit',
          color: '#d4af37',
          background: '#0a0a0a',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          borderRadius: '8px',
          cursor: 'pointer',
          minHeight: '38px',
          fontWeight: 600,
        }}
        aria-label={`Currency: ${currentInfo.name}. Click to change.`}
        aria-expanded={open}
      >
        <span>{currentInfo.code}</span>
        <span style={{ fontSize: '0.65rem', opacity: 0.6 }}>
          {open ? '\u25B4' : '\u25BE'}
        </span>
      </button>

      {open && (
        <>
          {/* Backdrop to close on outside click */}
          <div
            onClick={() => setOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 999 }}
          />
          <div
            style={{
              position: 'absolute',
              top: 'calc(100% + 0.4rem)',
              right: 0,
              minWidth: '200px',
              maxHeight: '400px',
              overflowY: 'auto',
              background: '#0a0a0a',
              border: '1px solid rgba(212, 175, 55, 0.35)',
              borderRadius: '10px',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.9)',
              zIndex: 1000,
              padding: '0.35rem',
            }}
          >
            <div style={{
              padding: '0.4rem 0.6rem 0.35rem',
              fontSize: '0.65rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: '#8a8578',
              borderBottom: '1px solid rgba(212,175,55,0.15)',
              marginBottom: '0.3rem',
            }}>
              Display Currency
            </div>
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                onClick={() => select(c.code)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '0.5rem 0.65rem',
                  fontSize: '0.82rem',
                  fontFamily: 'inherit',
                  color: c.code === current ? '#d4af37' : '#f0ede5',
                  background: c.code === current ? 'rgba(212, 175, 55, 0.12)' : '#0a0a0a',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
                onMouseEnter={(e) => {
                  if (c.code !== current) e.currentTarget.style.background = 'rgba(212, 175, 55, 0.08)';
                }}
                onMouseLeave={(e) => {
                  if (c.code !== current) e.currentTarget.style.background = '#0a0a0a';
                }}
              >
                <span>
                  <strong>{c.code}</strong>
                  <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: '#8a8578' }}>{c.name}</span>
                </span>
                {c.code === current && <span style={{ color: '#d4af37' }}>&#10003;</span>}
              </button>
            ))}
            <div style={{
              padding: '0.4rem 0.6rem',
              fontSize: '0.6rem',
              color: '#8a8578',
              borderTop: '1px solid rgba(212,175,55,0.15)',
              marginTop: '0.3rem',
              lineHeight: 1.4,
              textAlign: 'center',
              background: '#0a0a0a',
            }}>
              Approximate prices. PayNow converts at checkout with live rates.
            </div>
          </div>
        </>
      )}
    </div>
  );
}
