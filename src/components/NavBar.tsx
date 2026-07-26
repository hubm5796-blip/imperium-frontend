'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { discordAvatarUrl } from '@/lib/api';

const c = theme.colors;

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, logout, loginWithDiscord } = useAuth();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: c.dark, borderBottom: `1px solid ${c.gold}33`, padding: '1rem 1.5rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/Logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
          {!isMobile && <span style={{ fontSize: '1rem', fontWeight: 700, color: c.cream, letterSpacing: '0.5px' }}>Imperium MC</span>}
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
              <Link href="/dashboard" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={avatarUrl} alt={discord?.username} style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                ) : null}
                Dashboard
              </Link>
              <button
                onClick={() => void logout()}
                style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.875rem', minHeight: '44px' }}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={loginWithDiscord}
              style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.875rem', minHeight: '44px' }}
            >
              Login
            </button>
          )}
        </div>

        {isMobile && (
          <button style={{ color: c.gold, border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1.5rem', minHeight: '44px' }} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            ☰
          </button>
        )}
      </div>

      {isMobile && isOpen && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem', fontSize: '0.95rem' }}>
          <Link href="/features" style={{ color: c.cream, textDecoration: 'none', padding: '0.5rem 0' }}>Features</Link>
          <Link href="/progression" style={{ color: c.cream, textDecoration: 'none', padding: '0.5rem 0' }}>Progression</Link>
          <Link href="/economy" style={{ color: c.cream, textDecoration: 'none', padding: '0.5rem 0' }}>Economy</Link>
          <Link href="/leaderboards" style={{ color: c.cream, textDecoration: 'none', padding: '0.5rem 0' }}>Leaderboards</Link>
          {user ? (
            <>
              <Link href="/dashboard" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600, padding: '0.5rem 0' }}>Dashboard</Link>
              <button onClick={() => void logout()} style={{ textAlign: 'left', color: c.gold, fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.95rem', padding: '0.5rem 0' }}>Logout</button>
            </>
          ) : (
            <button onClick={loginWithDiscord} style={{ textAlign: 'left', color: c.gold, fontWeight: 600, cursor: 'pointer', border: 'none', backgroundColor: 'transparent', fontSize: '0.95rem', padding: '0.5rem 0' }}>Login</button>
          )}
        </div>
      )}
    </nav>
  );
}
