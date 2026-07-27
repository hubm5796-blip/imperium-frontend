'use client';

import { useEffect, useState } from 'react';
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
];

const DISCORD_URL = 'https://discord.gg/9qdP3Uqx3q';

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, logout, loginWithDiscord } = useAuth();

  // Shadow / stronger glass once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile drawer on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Left: logo + brand */}
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image
            src="/Logo.png"
            alt="ImperiumMC"
            width={40}
            height={40}
            priority
            className="brand-logo"
          />
          <span className="brand-name">ImperiumMC</span>
        </Link>

        {/* Center: primary nav */}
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
        </nav>

        {/* Right: actions */}
        <div className="nav-actions">
          <Link href="/store" className="nav-store">
            Store
          </Link>
          {user ? (
            <Link href="/dashboard" className="btn btn-gold btn-sm nav-dashboard">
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
          ) : (
            <button onClick={loginWithDiscord} className="btn btn-gold btn-sm">
              Login
            </button>
          )}
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-discord"
            aria-label="Join our Discord"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M20.317 4.369A19.79 19.79 0 0 0 15.885 3c-.21.375-.444.882-.608 1.283a18.27 18.27 0 0 0-5.554 0A12.6 12.6 0 0 0 9.11 3 19.74 19.74 0 0 0 4.677 4.37C1.7 8.81.875 13.13 1.287 17.39a19.9 19.9 0 0 0 6.073 3.058c.49-.667.927-1.376 1.302-2.122a12.9 12.9 0 0 1-2.05-.978c.172-.125.34-.255.502-.39a14.2 14.2 0 0 0 12.07 0c.164.139.332.269.502.39-.653.385-1.343.713-2.053.98.375.745.81 1.453 1.302 2.121a19.84 19.84 0 0 0 6.075-3.057c.485-4.945-.829-9.226-3.493-13.021ZM8.02 14.86c-1.182 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.955 2.42-2.157 2.42Zm7.96 0c-1.183 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.946 2.42-2.157 2.42Z" />
            </svg>
            <span className="nav-discord-text">Discord</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`hamburger ${open ? 'is-open' : ''}`} aria-hidden />
        </button>
      </div>

      {/* Mobile drawer */}
      <div id="nav-mobile" className={`nav-mobile ${open ? 'open' : ''}`}>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-mobile-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/store" className={`nav-mobile-link ${isActive('/store') ? 'nav-link-active' : ''}`}>
          Store
        </Link>
        <a
          href={DISCORD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-mobile-link nav-link-discord"
        >
          Discord
        </a>
        <div className="nav-mobile-auth">
          {user ? (
            <>
              <Link href="/dashboard" className="btn btn-gold w-full">
                Dashboard
              </Link>
              <button
                onClick={() => void logout()}
                className="btn btn-outline w-full"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={loginWithDiscord}
              className="btn btn-gold w-full"
            >
              Login with Discord
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 60;
          background: rgba(10, 10, 10, 0.55);
          backdrop-filter: blur(16px) saturate(160%);
          -webkit-backdrop-filter: blur(16px) saturate(160%);
          border-bottom: 1px solid rgba(212, 175, 55, 0.12);
          transition: background 280ms var(--ease), border-color 280ms var(--ease),
            box-shadow 280ms var(--ease);
        }
        .navbar.is-scrolled {
          background: rgba(10, 10, 10, 0.82);
          border-bottom-color: rgba(212, 175, 55, 0.22);
          box-shadow: 0 10px 30px -18px rgba(0, 0, 0, 0.9);
        }
        .navbar-inner {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.7rem 1.5rem;
          min-height: 68px;
        }
        .brand {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .brand-logo {
          border-radius: 8px;
          height: 40px !important;
          width: auto !important;
          transition: transform 280ms var(--ease);
        }
        .brand:hover .brand-logo {
          transform: scale(1.05);
        }
        .brand-name {
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.04em;
          color: var(--imperium-gold);
          font-size: 1.1rem;
          white-space: nowrap;
        }

        /* Centered nav */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          margin: 0 auto;
        }
        .nav-link {
          position: relative;
          font-size: 0.92rem;
          font-weight: 500;
          color: var(--text);
          padding: 0.55rem 0.95rem;
          border-radius: var(--radius-md);
          transition: color 200ms var(--ease), background 200ms var(--ease);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 0.25rem;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
          transform: translateX(-50%);
          transition: width 240ms var(--ease);
        }
        .nav-link:hover {
          color: var(--imperium-gold);
          background: rgba(212, 175, 55, 0.07);
        }
        .nav-link:hover::after {
          width: 60%;
        }
        .nav-link-active {
          color: var(--imperium-gold) !important;
        }
        .nav-link-active::after {
          width: 60%;
        }

        /* Right actions */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-shrink: 0;
        }
        .nav-store {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--imperium-gold-light);
          padding: 0.55rem 0.9rem;
          border-radius: var(--radius-md);
          transition: background 200ms var(--ease);
        }
        .nav-store:hover {
          background: rgba(212, 175, 55, 0.08);
        }
        .btn-sm {
          padding: 0.5rem 1.05rem;
          min-height: 40px;
          font-size: 0.85rem;
        }
        .nav-dashboard {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }
        .nav-avatar {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 1px solid rgba(26, 18, 8, 0.4);
        }
        .nav-discord {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.85rem;
          border-radius: var(--radius-md);
          color: #a9b4c2;
          font-size: 0.85rem;
          font-weight: 600;
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: color 200ms var(--ease), border-color 200ms var(--ease),
            background 200ms var(--ease), transform 200ms var(--ease);
        }
        .nav-discord:hover {
          color: #fff;
          background: rgba(88, 101, 242, 0.18);
          border-color: rgba(88, 101, 242, 0.5);
          transform: translateY(-1px);
        }

        /* Mobile toggle */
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
          transition: transform 240ms var(--ease), opacity 200ms var(--ease);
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

        /* Mobile drawer */
        .nav-mobile {
          display: none;
          flex-direction: column;
          padding: 0.5rem 1.5rem 1.25rem;
          border-top: 1px solid var(--border);
          background: rgba(8, 8, 8, 0.97);
          max-height: 0;
          overflow: hidden;
          transition: max-height 320ms var(--ease), padding 320ms var(--ease);
        }
        .nav-mobile.open {
          max-height: 480px;
        }
        .nav-mobile-link {
          padding: 0.9rem 0.5rem;
          color: var(--text);
          font-size: 0.95rem;
          font-weight: 500;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
        }
        .nav-mobile-link.nav-link-active {
          color: var(--imperium-gold);
        }
        .nav-link-discord {
          color: #a9b4c2;
          font-weight: 600;
        }
        .nav-mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin-top: 1rem;
        }
        .w-full {
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 980px) {
          .nav-links {
            display: none;
          }
        }
        @media (max-width: 760px) {
          .nav-actions {
            display: none;
          }
          .nav-toggle {
            display: block;
          }
          .nav-mobile {
            display: flex;
          }
          .brand-name {
            font-size: 1rem;
          }
        }
      `}</style>
    </header>
  );
}
