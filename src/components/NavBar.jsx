'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      fetch('https://api.imperiummc.net/api/auth/me', { credentials: 'include' })
        .then(r => r.json())
        .then(d => d.user && setUser(d.user))
        .catch(() => {});
    }
  }, []);

  return (
    <>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: c.dark, borderBottom: `1px solid ${c.gold}33`, padding: '1rem 1.5rem', overflow: 'hidden' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', minWidth: 0, flexShrink: 0 }}>
            <img src="/Logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
            {!isMobile && <span style={{ fontSize: '1rem', fontWeight: 700, color: c.cream, letterSpacing: '0.5px' }} >Imperium MC</span>}
          </Link>
          <div style={{ display: isMobile ? 'none' : 'flex', gap: '1.5rem', fontSize: '0.875rem', alignItems: 'center' }}>
            <Link href="/features" style={{ color: c.cream, textDecoration: 'none' }}>Features</Link>
            <Link href="/progression" style={{ color: c.cream, textDecoration: 'none' }}>Progression</Link>
            <Link href="/economy" style={{ color: c.cream, textDecoration: 'none' }}>Economy</Link>
            <Link href="/leaderboards" style={{ color: c.cream, textDecoration: 'none' }}>Leaderboards</Link>
            <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none' }}>Shop</a>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
            {user ? (
              <>
                <Link href="/dashboard" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Dashboard</Link>
                <button
                  onClick={async () => {
                    try {
                      await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' });
                    } finally {
                      setUser(null);
                      window.location.href = '/';
                    }
                  }}
                  style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.875rem', minHeight: '44px' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>Login</Link>
            )}
          </div>
          {isMobile && (
            <button style={{ color: c.gold, border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1.5rem', minHeight: '44px', flexShrink: 0 }} onClick={() => setIsOpen(!isOpen)}>
              ☰
            </button>
          )}
        </div>
      </nav>
      {isMobile && isOpen && (
        <div style={{ backgroundColor: c.dark, borderBottom: `1px solid ${c.gold}33`, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '60vh', overflowY: 'auto' }}>
          <Link href="/features" style={{ color: c.cream, textDecoration: 'none', padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Features</Link>
          <Link href="/progression" style={{ color: c.cream, textDecoration: 'none', padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Progression</Link>
          <Link href="/economy" style={{ color: c.cream, textDecoration: 'none', padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Economy</Link>
          <Link href="/leaderboards" style={{ color: c.cream, textDecoration: 'none', padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Leaderboards</Link>
          <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: c.cream, textDecoration: 'none', padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Shop</a>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Discord</a>
          {user ? (
            <>
              <Link href="/dashboard" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Dashboard</Link>
              <button
                onClick={async () => {
                  try {
                    await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' });
                  } finally {
                    setUser(null);
                    window.location.href = '/';
                  }
                }}
                style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '1rem', minHeight: '44px', padding: '0.75rem 0', textAlign: 'left' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, padding: '0.75rem 0', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Login</Link>
          )}
        </div>
      )}
    </>
  );
}
