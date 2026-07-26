'use client';

import { useEffect, useState, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { discordAvatarUrl } from '@/lib/api';

const c = theme.colors;

const NAV_ITEMS: { href: string; label: string; icon: string }[] = [
  { href: '/dashboard', label: 'Overview', icon: '⌂' },
  { href: '/dashboard/profile', label: 'Profile', icon: '⚔' },
  { href: '/dashboard/balances', label: 'Balances', icon: '🪙' },
  { href: '/dashboard/stats', label: 'Stats', icon: '♗' },
  { href: '/dashboard/link', label: 'Link Account', icon: '⛓' },
];

interface DashboardShellProps {
  children: ReactNode;
  /** If true, allow viewing even when minecraft is not yet linked. */
  allowUnlinked?: boolean;
}

/**
 * Shared dashboard chrome: auth gate, sidebar nav, and content area.
 * - Loading -> skeleton
 * - Unauthenticated -> redirect to /login
 * - Linked -> render children
 * - Unlinked -> show a link prompt unless allowUnlinked is set
 */
export default function DashboardShell({ children, allowUnlinked = false }: DashboardShellProps) {
  const { user, loading, isLinked } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login?from=/dashboard');
    }
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div style={{ backgroundColor: c.dark, minHeight: '100vh' }}>
        <NavBar />
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
          <div style={{ height: '2.5rem', width: '18rem', borderRadius: theme.radius.md, backgroundColor: c.charcoal, marginBottom: '1.5rem', opacity: 0.5 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ height: '8rem', borderRadius: theme.radius.lg, backgroundColor: c.charcoal, opacity: 0.4 }} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const discord = user.discord;
  const avatarUrl = discordAvatarUrl(discord.id, discord.avatar);
  const showUnlinkedPrompt = !isLinked && !allowUnlinked;

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <div style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '2rem', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem' }}>
        {/* Sidebar */}
        <aside style={{ width: isMobile ? '100%' : '240px', flexShrink: 0 }}>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={discord.username} style={{ width: '44px', height: '44px', borderRadius: '50%' }} />
              ) : (
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: c.gold, color: c.charcoal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                  {discord.username.charAt(0).toUpperCase()}
                </div>
              )}
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: c.cream, fontSize: '0.95rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{discord.username}</div>
                <div style={{ fontSize: '0.75rem', color: isLinked ? c.status.success : c.status.warning }}>{isLinked ? '● Linked' : '○ Not linked'}</div>
              </div>
            </div>
          </div>

          <nav style={{ display: 'flex', flexDirection: isMobile ? 'row' : 'column', gap: '0.25rem', flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.7rem 1rem',
                    borderRadius: theme.radius.md,
                    textDecoration: 'none',
                    color: active ? c.gold : c.cream,
                    backgroundColor: active ? `${c.gold}1a` : 'transparent',
                    fontWeight: active ? 600 : 400,
                    fontSize: '0.9rem',
                    border: `1px solid ${active ? c.border : 'transparent'}`,
                  }}
                >
                  <span aria-hidden style={{ width: '1.2em', textAlign: 'center' }}>{item.icon}</span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <main style={{ flex: 1, minWidth: 0 }}>
          {showUnlinkedPrompt ? <UnlinkedPrompt username={discord.username} /> : children}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function UnlinkedPrompt({ username }: { username: string }) {
  return (
    <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2.5rem', textAlign: 'center' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }} aria-hidden>⛓</div>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 900, color: c.gold, marginBottom: '0.75rem' }}>
        Link your Minecraft account
      </h1>
      <p style={{ color: c.cream, opacity: 0.85, maxWidth: '480px', margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
        Welcome, <strong>{username}</strong>. Your Discord is connected, but we still need your Minecraft
        account to pull your rank, balances, and stats.
      </p>
      <Link
        href="/dashboard/link"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: c.gold,
          color: c.charcoal,
          padding: '0.85rem 2rem',
          borderRadius: theme.radius.md,
          textDecoration: 'none',
          fontWeight: 700,
          fontSize: '1rem',
          minHeight: '44px',
        }}
      >
        Link your account
      </Link>
    </div>
  );
}
