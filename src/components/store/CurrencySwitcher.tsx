'use client';

import { useEffect, useRef, useState } from 'react';
import { CURRENCIES, type CurrencyCode, getStoredCurrency, setStoredCurrency } from '@/lib/currency';

export default function CurrencySwitcher() {
  const [current, setCurrent] = useState<CurrencyCode>('USD');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(getStoredCurrency());
  }, []);

  useEffect(() => {
    if (!open) return;
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function select(code: CurrencyCode) {
    setCurrent(code);
    setStoredCurrency(code);
    setOpen(false);
    window.dispatchEvent(new CustomEvent('currency-change', { detail: code }));
  }

  const currentInfo = CURRENCIES.find((c) => c.code === current) ?? CURRENCIES[0];

  return (
    <div ref={ref} style={{ position: 'relative', display: 'inline-block', zIndex: open ? 1001 : 'auto' }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          padding: '0.5rem 0.85rem',
          fontSize: '0.82rem',
          fontFamily: 'inherit',
          color: '#d4af37',
          background: '#0a0a0a',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          borderRadius: '8px',
          cursor: 'pointer',
          minHeight: '40px',
          fontWeight: 700,
          position: 'relative',
          zIndex: 1002,
        }}
        aria-label={`Currency: ${currentInfo.name}. Click to change.`}
        aria-expanded={open}
      >
        <span>{currentInfo.code}</span>
        <span style={{ fontSize: '0.65rem', opacity: 0.7 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 0.4rem)',
            right: 0,
            width: '220px',
            maxHeight: '420px',
            overflowY: 'auto',
            overflowX: 'hidden',
            background: '#0a0a0a',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            borderRadius: '10px',
            boxShadow: '0 16px 48px rgba(0, 0, 0, 0.95)',
            zIndex: 1003,
            padding: '0.3rem',
          }}
        >
          <div style={{
            padding: '0.45rem 0.65rem 0.35rem',
            fontSize: '0.65rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: '#8a8578',
            borderBottom: '1px solid rgba(212,175,55,0.2)',
            marginBottom: '0.25rem',
            background: '#0a0a0a',
            position: 'sticky',
            top: 0,
          }}>
            Display Currency
          </div>
          {CURRENCIES.map((c) => (
            <div
              key={c.code}
              onClick={() => select(c.code)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '0.5rem 0.65rem',
                fontSize: '0.82rem',
                color: c.code === current ? '#d4af37' : '#f0ede5',
                background: c.code === current ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                marginBottom: '0.15rem',
                transition: 'background 0.1s',
              }}
              onMouseEnter={(e) => {
                if (c.code !== current) e.currentTarget.style.background = 'rgba(212, 175, 55, 0.08)';
              }}
              onMouseLeave={(e) => {
                if (c.code !== current) e.currentTarget.style.background = 'transparent';
              }}
            >
              <span>
                <strong>{c.code}</strong>
                <span style={{ marginLeft: '0.5rem', fontSize: '0.75rem', color: '#8a8578' }}>{c.name}</span>
              </span>
              {c.code === current && <span style={{ color: '#d4af37', fontSize: '0.9rem' }}>✓</span>}
            </div>
          ))}
          <div style={{
            padding: '0.4rem 0.65rem',
            fontSize: '0.6rem',
            color: '#8a8578',
            borderTop: '1px solid rgba(212,175,55,0.2)',
            marginTop: '0.25rem',
            lineHeight: 1.4,
            textAlign: 'center',
            background: '#0a0a0a',
          }}>
            Approximate. PayNow converts at checkout.
          </div>
        </div>
      )}
    </div>
  );
}
