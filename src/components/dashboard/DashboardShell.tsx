'use client';

import { useEffect, useState, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Icon, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useAdmin } from '@/context/AdminContext';
import { discordAvatarUrl } from '@/lib/api';

const NAV_ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: '/dashboard', label: 'Overview', icon: 'landmark' },
  { href: '/dashboard/profile', label: 'Profile', icon: 'user' },
  { href: '/dashboard/cosmetics', label: 'Cosmetics', icon: 'sparkles' },
  { href: '/dashboard/crates', label: 'Crates', icon: 'gift' },
  { href: '/dashboard/tags', label: 'Tags', icon: 'tag' },
  { href: '/dashboard/legion', label: 'Legion', icon: 'shield' },
  { href: '/dashboard/leaderboards', label: 'Leaderboards', icon: 'trophy' },
  { href: '/dashboard/balances', label: 'Balances', icon: 'coins' },
  { href: '/dashboard/stats', label: 'Stats', icon: 'trending-up' },
  { href: '/dashboard/link', label: 'Link Account', icon: 'link' },
  { href: '/dashboard/settings', label: 'Settings', icon: 'help' },
];

// The staff-only entry point. Rendered separately at the bottom of the nav so
// it visually reads as a privileged zone (distinct icon + divider).
const ADMIN_ITEM: { href: string; label: string; icon: IconName } = {
  href: '/dashboard/admin',
  label: 'Admin',
  icon: 'shield-check',
};

interface DashboardShellProps {
  children: ReactNode;
  /** If true, allow viewing even when minecraft is not yet linked. */
  allowUnlinked?: boolean;
}

export default function DashboardShell({ children, allowUnlinked = false }: DashboardShellProps) {
  const { user, loading, isLinked } = useAuth();
  const { canAccessAdmin } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login?from=/dashboard');
    }
  }, [loading, user, router]);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  if (loading || !user) {
    return (
      <div className="shell-loading">
        <NavBar />
        <div className="loading-inner">
          <div className="skeleton" style={{ height: '2.5rem', width: '18rem', marginBottom: '1.5rem' }} />
          <div className="loading-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton" style={{ height: '8rem' }} />
            ))}
          </div>
        </div>
        <style jsx>{`
          .shell-loading {
            min-height: 100vh;
            background: var(--bg);
          }
          .loading-inner {
            max-width: 1240px;
            margin: 0 auto;
            padding: 4rem 1.5rem;
          }
          .loading-grid {
            display: grid;
            gap: 1.5rem;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          }
        `}</style>
      </div>
    );
  }

  const discord = user.discord;
  const avatarUrl = discordAvatarUrl(discord.id, discord.avatar);
  const showUnlinkedPrompt = !isLinked && !allowUnlinked;

  return (
    <div className="shell">
      <NavBar />
      <div className="shell-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="identity card">
            <div className="identity-row">
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatarUrl} alt={discord.username} className="identity-avatar" />
              ) : (
                <div className="identity-avatar identity-avatar-fallback">
                  {discord.username.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="identity-meta">
                <div className="identity-name">{discord.username}</div>
                <div className={`identity-status ${isLinked ? 'ok' : 'warn'}`}>
                  {isLinked ? '● Linked' : '○ Not linked'}
                </div>
              </div>
            </div>
          </div>

          <button
            className="drawer-toggle"
            aria-expanded={drawer}
            aria-label="Toggle navigation"
            onClick={() => setDrawer((v) => !v)}
          >
            Navigation {drawer ? '▲' : '▼'}
            {/* arrows are fine as text glyphs in a compact toggle */}
          </button>

          <nav className={`sidebar-nav ${drawer ? 'open' : ''}`} aria-label="Dashboard">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sidebar-link ${active ? 'active' : ''}`}
                >
                  <span className="sidebar-icon" aria-hidden>
                    <Icon name={item.icon} size={18} />
                  </span>
                  {item.label}
                </Link>
              );
            })}

            {canAccessAdmin && (
              <>
                <div className="sidebar-divider" aria-hidden>
                  <span>Staff</span>
                </div>
                <Link
                  href={ADMIN_ITEM.href}
                  className={`sidebar-link sidebar-link-admin ${
                    pathname === ADMIN_ITEM.href ? 'active' : ''
                  }`}
                >
                  <span className="sidebar-icon" aria-hidden>
                    <Icon name={ADMIN_ITEM.icon} size={18} />
                  </span>
                  {ADMIN_ITEM.label}
                </Link>
              </>
            )}
          </nav>
        </aside>

        {/* Content */}
        <main className="content">
          {showUnlinkedPrompt ? <UnlinkedPrompt username={discord.username} /> : children}
        </main>
      </div>
      <Footer />

      <style jsx>{`
        .shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          color: var(--text);
        }
        .shell-body {
          flex: 1;
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          gap: 2rem;
          padding: clamp(2rem, 4vw, 3rem) 1.5rem;
        }
        .sidebar {
          width: 240px;
          flex-shrink: 0;
        }
        .identity {
          padding: 1.4rem;
          margin-bottom: 1.25rem;
        }
        .identity-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .identity-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
          border: 1px solid var(--border-strong);
        }
        .identity-avatar-fallback {
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          color: #1a1208;
          font-weight: 800;
          font-family: var(--font-display);
        }
        .identity-meta {
          min-width: 0;
        }
        .identity-name {
          font-weight: 700;
          color: var(--text);
          font-size: 0.95rem;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .identity-status {
          font-size: 0.75rem;
          margin-top: 2px;
        }
        .identity-status.ok {
          color: var(--imperium-gold);
        }
        .identity-status.warn {
          color: #f59e0b;
        }
        .drawer-toggle {
          display: none;
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--imperium-gold);
          padding: 0.7rem 1rem;
          font-family: var(--font-display);
          font-size: 0.85rem;
          cursor: pointer;
          margin-bottom: 1rem;
        }
        .sidebar-nav {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.7rem 1rem;
          border-radius: var(--radius-md);
          text-decoration: none;
          color: var(--text);
          font-size: 0.9rem;
          border: 1px solid transparent;
          transition: var(--transition);
        }
        .sidebar-link:hover {
          background: rgba(212, 175, 55, 0.08);
          color: var(--imperium-gold);
        }
        .sidebar-link.active {
          background: rgba(212, 175, 55, 0.12);
          color: var(--imperium-gold);
          font-weight: 600;
          border-color: var(--border);
        }
        .sidebar-icon {
          width: 20px;
          height: 20px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--imperium-gold);
        }
        .sidebar-link.active .sidebar-icon {
          color: var(--imperium-gold-light);
        }
        .sidebar-divider {
          margin: 1rem 0.4rem 0.4rem;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border);
          font-family: var(--font-display);
          font-size: 0.66rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--text-dim);
        }
        /* Admin entry point — distinctive burgundy accent to signal privilege. */
        .sidebar-link-admin {
          position: relative;
          color: var(--imperium-marble);
        }
        .sidebar-link-admin .sidebar-icon {
          color: var(--imperium-blood-light);
        }
        .sidebar-link-admin::before {
          content: '';
          position: absolute;
          left: 0;
          top: 18%;
          bottom: 18%;
          width: 2px;
          border-radius: 2px;
          background: var(--imperium-blood);
          opacity: 0.7;
        }
        .sidebar-link-admin:hover {
          background: rgba(139, 0, 0, 0.12);
          color: var(--imperium-marble);
        }
        .sidebar-link-admin:hover .sidebar-icon {
          color: var(--imperium-blood-light);
        }
        .sidebar-link-admin.active {
          background: rgba(139, 0, 0, 0.18);
          color: var(--imperium-marble);
          border-color: rgba(139, 0, 0, 0.4);
        }
        .sidebar-link-admin.active::before {
          opacity: 1;
          box-shadow: 0 0 8px var(--imperium-blood-light);
        }
        .content {
          flex: 1;
          min-width: 0;
        }
        @media (max-width: 880px) {
          .shell-body {
            flex-direction: column;
          }
          .sidebar {
            width: 100%;
          }
          .drawer-toggle {
            display: block;
          }
          .sidebar-nav {
            display: none;
          }
          .sidebar-nav.open {
            display: flex;
            flex-direction: row;
            flex-wrap: wrap;
            gap: 0.5rem;
          }
          .sidebar-nav.open .sidebar-link {
            flex: 1 1 auto;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}

function UnlinkedPrompt({ username }: { username: string }) {
  return (
    <div className="prompt card">
      <div className="prompt-icon" aria-hidden>
        <Icon name="link" size={40} />
      </div>
      <h1 className="prompt-title">Link your Minecraft account</h1>
      <p className="prompt-text">
        Welcome, <strong>{username}</strong>. Your Discord is connected, but we still need your
        Minecraft account to pull your rank, balances, and stats.
      </p>
      <Link href="/dashboard/link" className="btn btn-gold">
        Link your account
      </Link>
      <style jsx>{`
        .prompt {
          padding: 2.5rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .prompt-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: var(--imperium-gold);
        }
        .prompt-title {
          font-size: 1.8rem;
          font-weight: 900;
          margin-bottom: 0.75rem;
        }
        .prompt-text {
          color: var(--text-muted);
          max-width: 480px;
          margin: 0 auto 1.5rem;
          line-height: 1.7;
        }
      `}</style>
    </div>
  );
}
