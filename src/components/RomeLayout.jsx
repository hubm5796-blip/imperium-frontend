'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { premiumColors as colors, premiumTypography as typography } from '@/theme/premium-design-system';

export function RomeLayout({ children, user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const isStaff = user?.role && ['staff', 'admin', 'owner'].includes(user.role);
  const isAdmin = user?.role && ['admin', 'owner'].includes(user.role);

  const handleLogout = async () => {
    try {
      await fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' });
    } finally {
      window.location.href = '/login';
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: colors.cream[50] }}>
      {/* Header Navigation */}
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b"
        style={{
          borderColor: `rgba(212, 175, 55, 0.1)`,
          backgroundColor: 'rgba(255, 255, 255, 0.9)'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: colors.gold[500] }}
            >
              ⚔
            </div>
            <span
              className="font-bold text-lg hidden sm:inline"
              style={{ color: colors.charcoal[800], fontFamily: typography.fonts.serif }}
            >
              ERA AETERNITATIS
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/leaderboards" className="text-sm font-medium" style={{ color: colors.charcoal[600] }}>
              Leaderboards
            </Link>
            <Link href="/news" className="text-sm font-medium" style={{ color: colors.charcoal[600] }}>
              News
            </Link>
            {isStaff && (
              <Link href="/staff" className="text-sm font-medium" style={{ color: colors.burgundy[500] }}>
                Staff
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin" className="text-sm font-medium" style={{ color: colors.accent[500] }}>
                Admin
              </Link>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors"
                  style={{ color: colors.gold[500] }}
                >
                  <span className="text-sm font-medium">{user.username}</span>
                  <span>▼</span>
                </button>

                {userMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg border"
                    style={{
                      backgroundColor: colors.cream[50],
                      borderColor: `rgba(212, 175, 55, 0.1)`
                    }}
                  >
                    <Link
                      href="/player/dashboard"
                      className="block px-4 py-2 text-sm"
                      style={{ color: colors.charcoal[600] }}
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/player/profile"
                      className="block px-4 py-2 text-sm"
                      style={{ color: colors.charcoal[600] }}
                    >
                      Profile
                    </Link>
                    <Link
                      href="/player/cosmetics"
                      className="block px-4 py-2 text-sm"
                      style={{ color: colors.charcoal[600] }}
                    >
                      Cosmetics
                    </Link>
                    <div style={{ borderTop: `1px solid rgba(212, 175, 55, 0.1)` }} />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm flex items-center gap-2"
                      style={{ color: colors.burgundy[500] }}
                    >
                      ↪ Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link href="/login" className="text-sm font-medium" style={{ color: colors.charcoal[600] }}>
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-white"
                  style={{ backgroundColor: colors.gold[500] }}
                >
                  Join
                </Link>
              </>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              style={{ color: colors.charcoal[600] }}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t p-4 space-y-2"
            style={{ borderColor: `rgba(212, 175, 55, 0.1)` }}
          >
            <Link href="/leaderboards" className="block px-4 py-2 text-sm" style={{ color: colors.charcoal[600] }}>
              Leaderboards
            </Link>
            <Link href="/news" className="block px-4 py-2 text-sm" style={{ color: colors.charcoal[600] }}>
              News
            </Link>
            {isStaff && (
              <Link href="/staff" className="block px-4 py-2 text-sm" style={{ color: colors.burgundy[500] }}>
                Staff
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin" className="block px-4 py-2 text-sm" style={{ color: colors.accent[500] }}>
                Admin
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">{children}</main>

      {/* Footer */}
      <footer
        className="mt-20 px-4 py-12 border-t"
        style={{ borderColor: `rgba(212, 175, 55, 0.1)`, backgroundColor: colors.cream[50] }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>
                Game
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: colors.charcoal[600] }}>
                <li>
                  <Link href="/leaderboards">Leaderboards</Link>
                </li>
                <li>
                  <Link href="/news">News</Link>
                </li>
                <li>
                  <Link href="/marketplace">Marketplace</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>
                Support
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: colors.charcoal[600] }}>
                <li>
                  <Link href="/support/tickets">Tickets</Link>
                </li>
                <li>
                  <a href="https://discord.gg/imperium" target="_blank" rel="noopener noreferrer">Discord</a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>
                Legal
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: colors.charcoal[600] }}>
                <li>
                  <Link href="/legal/terms">Terms</Link>
                </li>
                <li>
                  <Link href="/legal/privacy">Privacy</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>
                Account
              </h4>
              <ul className="space-y-2 text-sm" style={{ color: colors.charcoal[600] }}>
                <li>
                  <Link href="/login">Sign In</Link>
                </li>
                <li>
                  <Link href="/register">Register</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: colors.charcoal[900] }}>
                Follow
              </h4>
              <div className="flex gap-2 flex-wrap">
                <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>▶</a>
                <a href="https://twitter.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>𝕏</a>
                <a href="https://tiktok.com/@playimperiummvc" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>♪</a>
                <a href="https://instagram.com/playimperiummvc" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>◇</a>
                <a href="https://reddit.com/r/PlayImperium" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>⟳</a>
                <a href="https://discord.gg/imperium" target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold[500] }}>◆</a>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t text-center text-sm" style={{ borderColor: `rgba(212, 175, 55, 0.1)`, color: colors.charcoal[500] }}>
            <p>&copy; 2026 Imperium MC. All rights reserved.</p>
            <p style={{ fontSize: '0.75rem', opacity: 0.8, marginTop: '0.5rem' }}>A Minecraft prison server with economy, story, and progression.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
