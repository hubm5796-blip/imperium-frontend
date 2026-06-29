'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      fetch('https://api.imperiummc.net/api/auth/me', { credentials: 'include' })
        .then(r => r.json())
        .then(d => d.user && setUser(d.user))
        .catch(() => {});
    }
  }, []);

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img src="/Logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
          <span style={{ fontSize: '1rem', fontWeight: 700, color: colors.cream, letterSpacing: '0.5px' }} >Imperium MC</span>
        </Link>
        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem', alignItems: 'center' }}>
          <Link href="/features" style={{ color: colors.cream, textDecoration: 'none' }}>Features</Link>
          <Link href="/progression" style={{ color: colors.cream, textDecoration: 'none' }}>Progression</Link>
          <Link href="/economy" style={{ color: colors.cream, textDecoration: 'none' }}>Economy</Link>
          <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none' }}>Leaderboards</Link>
          <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none' }}>Shop</a>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
          {user ? (
            <>
              <Link href="/dashboard" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Dashboard</Link>
              <button
                onClick={async () => {
                  await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST' });
                  setUser(null);
                  window.location.href = '/';
                }}
                style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.875rem' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
