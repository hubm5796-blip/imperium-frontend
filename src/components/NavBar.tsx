'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { discordAvatarUrl } from '@/lib/api';

const NAV: { href: string; label: string }[] = [
  { href: '/features', label: 'Features' },
  { href: '/progression', label: 'Progression' },
  { href: '/economy', label: 'Economy' },
  { href: '/leaderboards', label: 'Leaderboards' },
  { href: '/store', label: 'Store' },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { user, logout, loginWithDiscord } = useAuth();

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/logo.webp"
            alt="Imperium MC"
            width={38}
            height={38}
            priority
            className="brand-logo"
          />
          <span className="brand-name">IMPERIUM</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://discord.gg/9qdP3Uqx3q"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link nav-link-discord"
          >
            Discord
          </a>
        </nav>

        <div className="nav-auth">
          {user ? (
            <>
              <Link href="/dashboard" className="btn btn-outline btn-sm">
                {avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt=""
                    className="nav-avatar"
                    width={20}
                    height={20}
                  />
                ) : null}
                Dashboard
              </Link>
              <button onClick={() => void logout()} className="btn btn-ghost btn-sm">
                Logout
              </button>
            </>
          ) : (
            <button onClick={loginWithDiscord} className="btn btn-gold btn-sm">
              Login
            </button>
          )}
        </div>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`hamburger ${open ? 'is-open' : ''}`} aria-hidden />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="nav-mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-mobile-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://discord.gg/9qdP3Uqx3q"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-mobile-link nav-link-discord"
            onClick={() => setOpen(false)}
          >
            Discord
          </a>
          <div className="nav-mobile-auth">
            {user ? (
              <>
                <Link href="/dashboard" className="btn btn-gold w-full" onClick={() => setOpen(false)}>
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    setOpen(false);
                    void logout();
                  }}
                  className="btn btn-outline w-full"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  setOpen(false);
                  loginWithDiscord();
                }}
                className="btn btn-gold w-full"
              >
                Login with Discord
              </button>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 10, 10, 0.72);
          backdrop-filter: blur(16px) saturate(140%);
          -webkit-backdrop-filter: blur(16px) saturate(140%);
          border-bottom: 1px solid rgba(212, 175, 55, 0.18);
        }
        .navbar-inner {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1.5rem;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
        }
        .brand-logo {
          border-radius: 6px;
          flex-shrink: 0;
        }
        .brand-name {
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.2em;
          color: var(--imperium-gold);
          font-size: 1.05rem;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-left: auto;
        }
        .nav-link {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text);
          padding: 0.55rem 0.85rem;
          border-radius: var(--radius-md);
          transition: var(--transition);
          position: relative;
        }
        .nav-link:hover {
          color: var(--imperium-gold);
          background: rgba(212, 175, 55, 0.08);
        }
        .nav-link-active {
          color: var(--imperium-gold) !important;
        }
        .nav-link-active::after {
          content: '';
          position: absolute;
          left: 0.85rem;
          right: 0.85rem;
          bottom: 0.2rem;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
        }
        .nav-link-discord {
          color: var(--imperium-gold-light);
          font-weight: 600;
        }
        .nav-auth {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-left: 0.5rem;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          min-height: 40px;
          font-size: 0.85rem;
        }
        .nav-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid var(--border-strong);
        }
        .w-full {
          width: 100%;
          justify-content: center;
        }
        .nav-toggle {
          display: none;
          margin-left: auto;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          width: 44px;
          height: 44px;
          cursor: pointer;
          position: relative;
        }
        .hamburger,
        .hamburger::before,
        .hamburger::after {
          content: '';
          position: absolute;
          left: 50%;
          width: 18px;
          height: 2px;
          background: var(--imperium-gold);
          transform: translateX(-50%);
          transition: var(--transition);
        }
        .hamburger {
          top: 50%;
          margin-top: -1px;
        }
        .hamburger::before {
          top: -6px;
        }
        .hamburger::after {
          top: 6px;
        }
        .hamburger.is-open {
          background: transparent;
        }
        .hamburger.is-open::before {
          top: 0;
          transform: translateX(-50%) rotate(45deg);
        }
        .hamburger.is-open::after {
          top: 0;
          transform: translateX(-50%) rotate(-45deg);
        }
        .nav-mobile {
          display: none;
          flex-direction: column;
          padding: 0.5rem 1.5rem 1.25rem;
          border-top: 1px solid var(--border);
          background: rgba(10, 10, 10, 0.95);
        }
        .nav-mobile-link {
          padding: 0.85rem 0.5rem;
          color: var(--text);
          font-size: 0.95rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
        }
        .nav-mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin-top: 1rem;
        }
        @media (max-width: 880px) {
          .nav-links,
          .nav-auth {
            display: none;
          }
          .nav-toggle {
            display: block;
            margin-left: auto;
          }
          .nav-mobile {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
