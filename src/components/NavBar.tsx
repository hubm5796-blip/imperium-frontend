'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { discordAvatarUrl } from '@/lib/api';
import {
  DISCORD_URL,
  NAV_ITEMS,
  NAV_PRIMARY,
  NAV_SECONDARY,
  SERVER_IP,
} from '@/lib/site';

interface ServerStatus {
  online: boolean;
  playerCount: number;
  maxPlayers: number;
}

/** Discord glyph used by both the navbar CTA and the mobile drawer. */
function DiscordIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.317 4.369A19.79 19.79 0 0 0 15.885 3c-.21.375-.444.882-.608 1.283a18.27 18.27 0 0 0-5.554 0A12.6 12.6 0 0 0 9.11 3 19.74 19.74 0 0 0 4.677 4.37C1.7 8.81.875 13.13 1.287 17.39a19.9 19.9 0 0 0 6.073 3.058c.49-.667.927-1.376 1.302-2.122a12.9 12.9 0 0 1-2.05-.978c.172-.125.34-.255.502-.39a14.2 14.2 0 0 0 12.07 0c.164.139.332.269.502.39-.653.385-1.343.713-2.053.98.375.745.81 1.453 1.302 2.121a19.84 19.84 0 0 0 6.075-3.057c.485-4.945-.829-9.226-3.493-13.021ZM8.02 14.86c-1.182 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.955 2.42-2.157 2.42Zm7.96 0c-1.183 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.946 2.42-2.157 2.42Z" />
    </svg>
  );
}

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const { user, logout, loginWithDiscord } = useAuth();
  const moreRef = useRef<HTMLDivElement | null>(null);

  // Shadow / stronger glass once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile drawer on route change + lock body scroll while open.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close the "More" dropdown on route change.
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Close the mobile drawer on Escape (keyboard accessibility).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  // Close the "More" dropdown on outside click or Escape.
  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

  // Server status pill — polls /api/server/status.
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    async function load() {
      try {
        const res = await fetch('/api/server/status', { cache: 'no-store' });
        if (!res.ok) throw new Error('status failed');
        const data: ServerStatus = await res.json();
        if (!cancelled) setStatus(data);
      } catch {
        if (!cancelled) setStatus({ online: false, playerCount: 0, maxPlayers: 200 });
      } finally {
        if (!cancelled) timer = setTimeout(load, 60_000);
      }
    }
    void load();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  const copyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const online = status?.online ?? false;

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Left: Roman logo + wordmark */}
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Imperium MC home">
          <span className="brand-seal" aria-hidden>
            <Image
              src="/Logo.png"
              alt=""
              width={36}
              height={36}
              priority
              className="brand-logo"
            />
          </span>
          <span className="brand-text">
            <span className="brand-wordmark">IMPERIUM</span>
            <span className="brand-mark">MC</span>
          </span>
        </Link>

        {/* Center: primary nav (top links + secondary pages in a "More" dropdown) */}
        <nav className="nav-links" aria-label="Primary">
          {NAV_PRIMARY.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}

          {/* Secondary pages grouped under "More" to declutter the bar */}
          <div
            className={`nav-more ${moreOpen ? 'is-open' : ''}`}
            ref={moreRef}
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              className={`nav-link nav-more-btn ${NAV_SECONDARY.some((i) => isActive(i.href)) ? 'nav-link-active' : ''}`}
              aria-haspopup="true"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
            >
              More <span className="nav-more-chev" aria-hidden>▾</span>
            </button>
            <div className="nav-more-menu" role="menu">
              {NAV_SECONDARY.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  className={`nav-more-link ${isActive(item.href) ? 'active' : ''}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setMoreOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Right: server status + actions */}
        <div className="nav-actions">
          <button
            type="button"
            className={`status-pill ${online ? 'on' : 'off'} ${status ? '' : 'loading'}`}
            onClick={copyIp}
            title={online ? `Copy IP: ${SERVER_IP}` : 'Server status'}
            aria-label={`Server ${online ? 'online' : 'offline'} — ${online ? `${status?.playerCount} players` : 'launching soon'}`}
          >
            <span className="status-dot" aria-hidden />
            <span className="status-meta">
              <span className="status-label">
                {status ? (online ? 'Online' : 'Soon') : '···'}
              </span>
              <span className="status-count">
                {status
                  ? online
                    ? `${status.playerCount}/${status.maxPlayers}`
                    : 'Late 2026'
                  : ''}
              </span>
            </span>
          </button>

          {user ? (
            <Link href="/dashboard" className="btn btn-outline btn-sm nav-dashboard">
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
            <button type="button" onClick={loginWithDiscord} className="btn btn-outline btn-sm">
              Login
            </button>
          )}

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-glow btn-sm nav-discord-cta"
          >
            <DiscordIcon size={18} />
            <span>Join Discord</span>
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="nav-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`hamburger ${open ? 'is-open' : ''}`} aria-hidden />
        </button>
      </div>

      {/* Mobile slide-in drawer */}
      <div
        className={`nav-overlay ${open ? 'open' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <div id="nav-mobile" className={`nav-mobile ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="nav-mobile-head">
          <span className="nav-mobile-brand">
            <Image src="/Logo.png" alt="" width={28} height={28} className="brand-logo" />
            <span className="text-gradient-gold">IMPERIUM MC</span>
          </span>
          <button
            type="button"
            className="nav-mobile-close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            &times;
          </button>
        </div>

        <nav className="nav-mobile-links" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-mobile-link ${isActive(item.href) ? 'active' : ''}`}
            >
              <span>{item.label}</span>
              <span className="nav-mobile-chev" aria-hidden>›</span>
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={`status-pill mobile ${online ? 'on' : 'off'}`}
          onClick={copyIp}
          title={online ? `Copy IP: ${SERVER_IP}` : 'Server status'}
          aria-label={online ? `Server online, ${status?.playerCount} of ${status?.maxPlayers} players — copy IP ${SERVER_IP}` : 'Server status — launching soon'}
        >
          <span className="status-dot" aria-hidden />
          <span className="status-meta">
            <span className="status-label">
              {status ? (online ? 'Server Online' : 'Launching Soon') : 'Checking…'}
            </span>
            <span className="status-count">
              {online
                ? `${status?.playerCount}/${status?.maxPlayers} patricians`
                : copied
                  ? 'IP copied!'
                  : SERVER_IP}
            </span>
          </span>
        </button>

        <div className="nav-mobile-auth">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-glow w-full"
          >
            <DiscordIcon size={18} />
            Join Discord
          </a>
          {user ? (
            <>
              <Link href="/dashboard" className="btn btn-outline w-full">
                Dashboard
              </Link>
              <button type="button" onClick={() => void logout()} className="btn btn-ghost w-full">
                Logout
              </button>
            </>
          ) : (
            <button type="button" onClick={loginWithDiscord} className="btn btn-outline w-full">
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
          background: rgba(10, 10, 10, 0.45);
          backdrop-filter: blur(16px) saturate(160%);
          -webkit-backdrop-filter: blur(16px) saturate(160%);
          border-bottom: 1px solid rgba(212, 175, 55, 0.12);
          transition: background 280ms var(--ease), border-color 280ms var(--ease),
            box-shadow 280ms var(--ease);
        }
        .navbar.is-scrolled {
          background: rgba(10, 10, 10, 0.88);
          border-bottom-color: rgba(212, 175, 55, 0.28);
          box-shadow: 0 10px 30px -18px rgba(0, 0, 0, 0.9);
        }
        .navbar-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.6rem 1.5rem;
          min-height: 70px;
        }

        /* ── Brand ── */
        .brand {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          text-decoration: none;
          flex-shrink: 0;
        }
        .brand-seal {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 25%, rgba(212, 175, 55, 0.25), rgba(18, 18, 18, 0.6) 70%);
          border: 1px solid var(--border-strong);
          box-shadow: inset 0 0 12px rgba(212, 175, 55, 0.15), 0 0 0 3px rgba(10, 10, 10, 0.9);
          transition: transform 280ms var(--ease), box-shadow 280ms var(--ease);
        }
        .brand-logo {
          border-radius: 6px;
          height: 28px;
          width: 28px;
          object-fit: cover;
        }
        .brand:hover .brand-seal {
          transform: scale(1.05);
          box-shadow: inset 0 0 14px rgba(212, 175, 55, 0.28), 0 0 18px rgba(212, 175, 55, 0.3);
        }
        .brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .brand-wordmark {
          font-family: var(--font-display);
          font-weight: 900;
          font-size: 1.12rem;
          letter-spacing: 0.16em;
          background: linear-gradient(135deg, #f5e1a4 0%, var(--imperium-gold) 50%, var(--imperium-gold-dark) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 1px 18px rgba(212, 175, 55, 0.25);
        }
        .brand-mark {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.62rem;
          letter-spacing: 0.5em;
          color: var(--imperium-gold-dark);
          margin-left: 2px;
        }

        /* ── Center nav ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.15rem;
          margin: 0 auto;
        }
        .nav-link {
          position: relative;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--text);
          opacity: 0.82;
          padding: 0.55rem 0.7rem;
          border-radius: var(--radius-md);
          transition: color 200ms var(--ease), opacity 200ms var(--ease), background 200ms var(--ease);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          left: 50%;
          bottom: 0.2rem;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
          transform: translateX(-50%);
          transition: width 240ms var(--ease);
        }
        .nav-link:hover {
          color: var(--imperium-gold-light);
          opacity: 1;
          background: rgba(212, 175, 55, 0.06);
        }
        .nav-link:hover::after {
          width: 70%;
        }
        .nav-link-active {
          color: var(--imperium-gold) !important;
          opacity: 1 !important;
        }
        .nav-link-active::after {
          width: 70%;
        }

        /* ── "More" dropdown (secondary nav) ── */
        .nav-more {
          position: relative;
        }
        .nav-more-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: transparent;
          border: 0;
          cursor: pointer;
          font-family: inherit;
        }
        .nav-more-chev {
          font-size: 0.62rem;
          opacity: 0.7;
          transition: transform 240ms var(--ease), opacity 200ms var(--ease);
        }
        .nav-more.is-open .nav-more-btn .nav-more-chev {
          transform: rotate(180deg);
          opacity: 1;
        }
        .nav-more-menu {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: 0.4rem;
          min-width: 180px;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
          padding: 0.45rem;
          background: rgba(10, 10, 10, 0.98);
          border: 1px solid var(--border-strong);
          border-radius: var(--radius-md);
          backdrop-filter: blur(16px) saturate(160%);
          -webkit-backdrop-filter: blur(16px) saturate(160%);
          box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.9);
          /* Hidden by default; revealed on hover/open (desktop) */
          opacity: 0;
          visibility: hidden;
          transform: translateY(-6px);
          transition: opacity 200ms var(--ease), transform 200ms var(--ease),
            visibility 200ms var(--ease);
          z-index: 50;
        }
        .nav-more.is-open .nav-more-menu {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }
        .nav-more-link {
          display: block;
          width: 100%;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          color: var(--text);
          opacity: 0.82;
          white-space: nowrap;
          transition: color 200ms var(--ease), opacity 200ms var(--ease),
            background 200ms var(--ease);
        }
        .nav-more-link:hover,
        .nav-more-link:focus-visible {
          color: var(--imperium-gold-light);
          opacity: 1;
          background: rgba(212, 175, 55, 0.08);
          outline: none;
        }
        .nav-more-link.active {
          color: var(--imperium-gold);
          opacity: 1;
          background: rgba(212, 175, 55, 0.1);
        }

        /* ── Right actions ── */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .btn-sm {
          padding: 0.5rem 1rem;
          min-height: 40px;
          font-size: 0.84rem;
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
        .nav-discord-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        /* ── Server status pill ── */
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.3rem 0.7rem 0.3rem 0.55rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: rgba(10, 10, 10, 0.5);
          cursor: pointer;
          font-family: var(--font-body);
          transition: border-color 200ms var(--ease), background 200ms var(--ease),
            transform 200ms var(--ease);
        }
        .status-pill:hover {
          border-color: var(--border-strong);
          transform: translateY(-1px);
        }
        .status-pill.loading .status-meta { opacity: 0.5; }
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .status-pill.on .status-dot {
          background: #10b981;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.6);
          animation: status-ping 2s infinite;
        }
        .status-pill.off .status-dot {
          background: #f59e0b;
          box-shadow: 0 0 8px rgba(245, 158, 11, 0.5);
        }
        .status-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }
        .status-label {
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text);
        }
        .status-pill.on .status-label { color: #34d399; }
        .status-pill.off .status-label { color: #fbbf24; }
        .status-count {
          font-family: var(--font-mono);
          font-size: 0.66rem;
          color: var(--text-muted);
        }
        @keyframes status-ping {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); }
          70% { box-shadow: 0 0 0 7px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        /* ── Mobile toggle ── */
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
        .hamburger { top: 50%; margin-top: -1px; }
        .hamburger::before { top: -6px; }
        .hamburger::after { top: 6px; }
        .hamburger.is-open { background: transparent; }
        .hamburger.is-open::before { top: 0; transform: translateX(-50%) rotate(45deg); }
        .hamburger.is-open::after { top: 0; transform: translateX(-50%) rotate(-45deg); }

        /* ── Mobile slide-in drawer + overlay ── */
        .nav-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(2px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 280ms var(--ease);
          z-index: 70;
        }
        .nav-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        .nav-mobile {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          height: 100dvh;
          width: min(86vw, 340px);
          background: linear-gradient(180deg, rgba(14, 14, 14, 0.98), rgba(8, 8, 8, 0.99));
          border-left: 1px solid var(--border-strong);
          box-shadow: -24px 0 60px -20px rgba(0, 0, 0, 0.9);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 0;
          transform: translateX(100%);
          transition: transform 320ms var(--ease);
          z-index: 71;
          overflow-y: auto;
        }
        .nav-mobile.open { transform: translateX(0); }
        .nav-mobile-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.1rem 1.4rem 0.85rem;
          border-bottom: 1px solid var(--border);
        }
        .nav-mobile-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.14em;
          font-size: 0.95rem;
        }
        .nav-mobile-close {
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 50%;
          /* 44px touch target (WCAG 2.5.5) */
          width: 44px;
          height: 44px;
          color: var(--imperium-gold);
          font-size: 1.5rem;
          line-height: 1;
          cursor: pointer;
          transition: var(--transition);
        }
        .nav-mobile-close:hover {
          border-color: var(--imperium-gold);
          transform: rotate(90deg);
        }
        .nav-mobile-links {
          display: flex;
          flex-direction: column;
          padding: 0.5rem 0.85rem;
        }
        .nav-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.95rem 0.75rem;
          color: var(--text);
          font-size: 0.98rem;
          font-weight: 500;
          border-bottom: 1px solid rgba(212, 175, 55, 0.08);
          transition: var(--transition);
        }
        .nav-mobile-link:hover {
          color: var(--imperium-gold);
          background: rgba(212, 175, 55, 0.06);
          padding-left: 1rem;
        }
        .nav-mobile-link.active {
          color: var(--imperium-gold);
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.12), transparent);
        }
        .nav-mobile-chev {
          color: var(--imperium-gold-dark);
          font-size: 1.2rem;
          opacity: 0.7;
        }
        .nav-mobile .status-pill.mobile {
          margin: 0.5rem 1rem 0;
          align-self: stretch;
          width: auto;
          padding: 0.55rem 0.85rem;
        }
        .nav-mobile .status-pill.mobile .status-label { font-size: 0.82rem; }
        .nav-mobile .status-pill.mobile .status-count { font-size: 0.72rem; }
        .nav-mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          padding: 1rem 1rem 1.6rem;
          margin-top: auto;
        }
        .w-full {
          width: 100%;
          justify-content: center;
        }

        /* ── Responsive collapse ── */
        @media (max-width: 1024px) {
          .nav-links { display: none; }
          .nav-toggle { display: block; }
        }
        @media (max-width: 980px) {
          .nav-actions { display: none; }
          .nav-overlay { display: block; }
          .brand-mark { display: none; }
        }
        @media (max-width: 480px) {
          .navbar-inner { padding: 0.55rem 1rem; }
          .brand-wordmark { font-size: 1rem; }
          .brand-seal { width: 38px; height: 38px; }
        }
        /* Touch devices: ensure all compact controls meet the 44px minimum */
        @media (pointer: coarse) {
          .btn-sm { min-height: 44px; }
          .nav-mobile-link { min-height: 44px; }
        }
      `}</style>
    </header>
  );
}
