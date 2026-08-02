'use client';

import { useEffect, useState, ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { Icon, type IconName } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useAdmin } from '@/context/AdminContext';
import { apiFetch, discordAvatarUrl, formatAmount } from '@/lib/api';

interface ServerStatus {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
}

const NAV_ITEMS: { href: string; label: string; icon: IconName }[] = [
  { href: '/dashboard', label: 'Overview', icon: 'landmark' },
  { href: '/dashboard/profile', label: 'Profile', icon: 'user' },
  { href: '/dashboard/cosmetics', label: 'Cosmetics', icon: 'sparkles' },
  { href: '/dashboard/crates', label: 'Crates', icon: 'gift' },
  { href: '/dashboard/tags', label: 'Tags', icon: 'tag' },
  { href: '/dashboard/legion', label: 'Legion', icon: 'shield' },
  { href: '/dashboard/leaderboards', label: 'Leaderboards', icon: 'trophy' },
  { href: '/dashboard/balances', label: 'Balances', icon: 'coins' },
  { href: '/dashboard/subscription', label: 'Subscription', icon: 'crown' },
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
  const { user, loading, isLinked, loginWithDiscord } = useAuth();
  const { canAccessAdmin } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const [drawer, setDrawer] = useState(false);
  // Server status for the guest-facing login prompt (logged-out viewers).
  const [server, setServer] = useState<ServerStatus | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login?from=/dashboard');
    }
  }, [loading, user, router]);

  // When logged out, fetch the server pill in the background so the guest
  // block can show live status immediately (instead of a blank page).
  useEffect(() => {
    if (loading || user) return;
    let cancelled = false;
    apiFetch<ServerStatus>('/api/server/status')
      .then((data) => {
        if (!cancelled) setServer(data);
      })
      .catch(() => {
        /* best-effort; the guest block falls back to a neutral pill */
      });
    return () => {
      cancelled = true;
    };
  }, [loading, user]);

  // Close the mobile drawer whenever the route changes.
  useEffect(() => {
    setDrawer(false);
  }, [pathname]);

  // While the session is still being resolved, show a visible gold-tinted
  // loading skeleton (the old near-invisible white-at-4% was effectively blank).
  if (loading) {
    return (
      <div className="shell-loading">
        <NavBar />
        <div className="loading-inner">
          <span className="loading-label">Loading your empire&hellip;</span>
          <div className="skeleton-gold" style={{ height: '2.5rem', width: '18rem', marginBottom: '1.5rem' }} />
          <div className="loading-grid">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton-gold" style={{ height: '8rem' }} />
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
          .loading-label {
            display: block;
            font-family: var(--font-display);
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--imperium-gold-light);
            margin-bottom: 1.5rem;
            letter-spacing: 0.02em;
          }
          /* Gold-tinted shimmer — visible against the dark background,
             unlike the old white-at-4% skeleton. */
          .skeleton-gold {
            background: linear-gradient(
              90deg,
              rgba(212, 175, 55, 0.12) 25%,
              rgba(212, 175, 55, 0.24) 37%,
              rgba(212, 175, 55, 0.12) 63%
            );
            background-size: 200% 100%;
            animation: shimmer 1.4s infinite;
            border-radius: var(--radius-md);
            border: 1px solid rgba(212, 175, 55, 0.18);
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

  // Auth resolved and the viewer is not logged in. The redirect to /login
  // is already in flight, but render a guest-facing block now so they see
  // something useful immediately instead of a blank page.
  if (!user) {
    return <GuestBlock onLogin={loginWithDiscord} server={server} />;
  }

  // Identity display works for either session type: a Discord session always
  // has `discord`; an mc_code session has it only if that Minecraft account
  // happens to already be linked. Otherwise fall back to a Minecraft-flavored
  // identity built from the session's UUID — never assume `discord` exists.
  const discord = user.discord;
  const displayName = discord?.username ?? user.minecraft?.username ?? 'Citizen';
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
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
                <img src={avatarUrl} alt={displayName} className="identity-avatar" />
              ) : (
                <div className="identity-avatar identity-avatar-fallback">
                  {displayName.charAt(0).toUpperCase()}
                </div>
              )}
              <div className="identity-meta">
                <div className="identity-name">{displayName}</div>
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
          {showUnlinkedPrompt ? <UnlinkedPrompt username={displayName} /> : children}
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
        /* .sidebar-link, .sidebar-link-admin, .sidebar-icon styles moved to
           globals.css — styled-jsx scoping bug prevents them from applying
           to elements rendered inside next/link <a>. */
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
        Welcome, <strong>{username}</strong>. You&apos;re signed in, but we still need your
        Minecraft account linked to pull your rank, balances, and stats.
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

/**
 * Guest-facing block shown to logged-out viewers who land on /dashboard.
 *
 * Middleware redirects them to /login, but before that redirect fires the
 * page is otherwise blank. This renders immediately so they see a path
 * forward: a Discord login button, a short pitch, and the live server pill.
 */
function GuestBlock({
  onLogin,
  server,
}: {
  onLogin: () => void;
  server: ServerStatus | null;
}) {
  return (
    <div className="guest-shell">
      <NavBar />
      <div className="guest-inner">
        <div className="card guest-card">
          <div className="guest-pill">
            <span
              className={`guest-dot ${server?.online ? 'on' : 'off'}`}
              aria-hidden
            />
            <span className="guest-state">
              {server ? (server.online ? 'Realm Online' : 'Realm Offline') : 'Checking realm\u2026'}
            </span>
            {server && (
              <span className="guest-count">
                {formatAmount(server.playerCount)} / {formatAmount(server.maxPlayers)}
              </span>
            )}
          </div>
          <h1 className="guest-title">Access your citizen dashboard</h1>
          <p className="guest-text">
            Link your Discord to access your citizen dashboard &mdash; track your rank,
            balances, cosmetics, and more.
          </p>
          <button className="btn btn-gold btn-glow guest-btn" onClick={onLogin}>
            <Icon name="message" size={16} /> Continue with Discord
          </button>
          <span className="guest-note">Redirecting to login&hellip;</span>
        </div>
      </div>
      <style jsx>{`
        .guest-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: var(--bg);
          color: var(--text);
        }
        .guest-inner {
          flex: 1;
          display: grid;
          place-items: center;
          padding: 3rem 1.5rem;
        }
        .guest-card {
          max-width: 520px;
          width: 100%;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 2.75rem;
        }
        /* Server status pill */
        .guest-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          background: rgba(18, 18, 18, 0.6);
          border: 1px solid var(--border);
          font-size: 0.82rem;
          margin-bottom: 1.5rem;
        }
        .guest-dot {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .guest-dot.on {
          background: #10b981;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
          animation: guest-pulse 2s infinite;
        }
        .guest-dot.off { background: #6b6b5f; }
        .guest-state { font-weight: 700; }
        .guest-count {
          font-family: var(--font-mono);
          color: var(--text-muted);
          padding-left: 0.6rem;
          border-left: 1px solid var(--border);
        }
        @keyframes guest-pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6); }
          70% { box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
        .guest-title {
          font-size: 1.8rem;
          font-weight: 900;
          margin-bottom: 0.75rem;
        }
        .guest-text {
          color: var(--text-muted);
          max-width: 380px;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        .guest-btn {
          width: 100%;
          max-width: 320px;
        }
        .guest-note {
          margin-top: 1rem;
          font-size: 0.78rem;
          color: var(--text-dim);
        }
      `}</style>
    </div>
  );
}
