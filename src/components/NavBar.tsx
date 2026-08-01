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

function DiscordIcon({ size = 18 }: { size?: number }) {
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { setMoreOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!moreOpen) return;
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMoreOpen(false); };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [moreOpen]);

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
    return () => { cancelled = true; if (timer) clearTimeout(timer); };
  }, []);

  const copyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_IP);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };

  const discord = user?.discord;
  const avatarUrl = discord ? discordAvatarUrl(discord.id, discord.avatar) : null;
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);
  const online = status?.online ?? false;
  const moreActive = NAV_SECONDARY.some((i) => isActive(i.href));

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-inner">
        {/* Brand — just the IMC logo */}
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Imperium MC home">
          <Image src="/Logo.png" alt="Imperium MC" width={38} height={38} priority className="brand-logo" />
          <span className="brand-text">IMPERIUM MC</span>
        </Link>

        {/* Desktop nav */}
        <nav className="nav-links" aria-label="Primary">
          {NAV_PRIMARY.map((item) => (
            <Link key={item.href} href={item.href} className={`nav-pill ${isActive(item.href) ? 'active' : ''}`}>
              {item.label}
            </Link>
          ))}
          <div className={`nav-more ${moreOpen ? 'open' : ''} ${moreActive ? 'active' : ''}`} ref={moreRef}
            onMouseEnter={() => setMoreOpen(true)} onMouseLeave={() => setMoreOpen(false)}>
            <button type="button" className="nav-pill nav-more-trigger" aria-haspopup="true" aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}>
              More <svg width="10" height="10" viewBox="0 0 12 12" className="nav-chev"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="nav-dropdown" role="menu">
              {NAV_SECONDARY.map((item) => (
                <Link key={item.href} href={item.href} role="menuitem"
                  className={`nav-dropdown-link ${isActive(item.href) ? 'active' : ''}`}
                  onClick={() => setMoreOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>

        {/* Right actions */}
        <div className="nav-right">
          <button type="button" className={`status-pill ${online ? 'on' : 'off'}`} onClick={copyIp}
            title={online ? `Copy IP: ${SERVER_IP}` : 'Server status'}
            aria-label={`Server ${online ? 'online' : 'offline'}`}>
            <span className="status-dot" aria-hidden />
            <span className="status-text">
              <span className="status-label">{online ? 'Online' : 'Soon'}</span>
              <span className="status-count">
                {online ? `${status?.playerCount}/${status?.maxPlayers}` : copied ? 'Copied!' : SERVER_IP}
              </span>
            </span>
          </button>

          {user ? (
            <Link href="/dashboard" className="nav-btn nav-btn-outline">
              {avatarUrl ? <img src={avatarUrl} alt="" className="nav-avatar" width={22} height={22} /> : null}
              Dashboard
            </Link>
          ) : (
            <button type="button" onClick={loginWithDiscord} className="nav-btn nav-btn-outline">Login</button>
          )}

          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="nav-btn nav-btn-gold">
            <DiscordIcon size={16} /> Discord
          </a>
        </div>

        {/* Mobile toggle */}
        <button type="button" className="nav-toggle" aria-label="Toggle menu" aria-expanded={open}
          aria-controls="nav-mobile" onClick={() => setOpen((v) => !v)}>
          <span className={`hamburger ${open ? 'open' : ''}`} aria-hidden />
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`nav-overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} aria-hidden />
      <div id="nav-mobile" className={`nav-mobile ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="nav-mobile-head">
          <Link href="/" className="nav-mobile-brand" onClick={() => setOpen(false)}>
            <Image src="/Logo.png" alt="" width={30} height={30} className="brand-logo" />
            IMPERIUM MC
          </Link>
          <button type="button" className="nav-mobile-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>
        <nav className="nav-mobile-links" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href}
              className={`nav-mobile-link ${isActive(item.href) ? 'active' : ''}`}>
              <span>{item.label}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="nav-mobile-chev"><path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          ))}
        </nav>
        <button type="button" className={`status-pill mobile ${online ? 'on' : 'off'}`} onClick={copyIp}>
          <span className="status-dot" aria-hidden />
          <span className="status-text">
            <span className="status-label">{online ? 'Server Online' : 'Launching Soon'}</span>
            <span className="status-count">{online ? `${status?.playerCount}/${status?.maxPlayers}` : copied ? 'IP copied!' : SERVER_IP}</span>
          </span>
        </button>
        <div className="nav-mobile-auth">
          <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="nav-btn nav-btn-gold w-full">
            <DiscordIcon size={18} /> Join Discord
          </a>
          {user ? (
            <>
              <Link href="/dashboard" className="nav-btn nav-btn-outline w-full">Dashboard</Link>
              <button type="button" onClick={() => void logout()} className="nav-btn nav-btn-ghost w-full">Logout</button>
            </>
          ) : (
            <button type="button" onClick={loginWithDiscord} className="nav-btn nav-btn-outline w-full">Login with Discord</button>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 60;
          background: rgba(8, 8, 8, 0.5);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 1px solid rgba(212, 175, 55, 0.1);
          transition: background 280ms var(--ease), border-color 280ms var(--ease), box-shadow 280ms var(--ease);
        }
        .navbar.is-scrolled {
          background: rgba(8, 8, 8, 0.92);
          border-bottom-color: rgba(212, 175, 55, 0.22);
          box-shadow: 0 8px 32px -12px rgba(0, 0, 0, 0.9);
        }
        .navbar-inner {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0 1.5rem;
          min-height: 64px;
        }

        /* ── Brand ── */
        .brand {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          text-decoration: none;
          flex-shrink: 0;
          padding: 0.25rem 0.5rem 0.25rem 0;
        }
        .brand-logo {
          border-radius: 8px;
          width: 38px;
          height: 38px;
          object-fit: cover;
          transition: transform 280ms var(--ease);
        }
        .brand:hover .brand-logo { transform: scale(1.06); }
        .brand-text {
          font-family: var(--font-display);
          font-weight: 900;
          font-size: 1rem;
          letter-spacing: 0.18em;
          background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold), var(--imperium-gold-dark));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          white-space: nowrap;
        }

        /* ── Nav pills ── */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.2rem;
          margin: 0 auto;
        }
        .nav-pill {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: var(--text);
          opacity: 0.72;
          padding: 0.45rem 0.85rem;
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          background: transparent;
          font-family: inherit;
          cursor: pointer;
          white-space: nowrap;
          text-decoration: none;
          transition: color 200ms var(--ease), opacity 200ms var(--ease), background 200ms var(--ease), border-color 200ms var(--ease);
        }
        .nav-pill:hover {
          color: var(--imperium-gold-light);
          opacity: 1;
          background: rgba(212, 175, 55, 0.06);
          border-color: rgba(212, 175, 55, 0.12);
        }
        .nav-pill.active {
          color: var(--imperium-gold);
          opacity: 1;
          background: rgba(212, 175, 55, 0.1);
          border-color: rgba(212, 175, 55, 0.2);
        }
        .nav-chev { transition: transform 200ms var(--ease); }
        .nav-more.open .nav-chev { transform: rotate(180deg); }

        /* ── More dropdown ── */
        .nav-more { position: relative; }
        .nav-dropdown {
          position: absolute;
          top: calc(100% + 0.4rem);
          left: 50%;
          transform: translateX(-50%) translateY(-6px);
          min-width: 170px;
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
          padding: 0.4rem;
          background: rgba(10, 10, 10, 0.98);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: var(--radius-md);
          backdrop-filter: blur(20px) saturate(160%);
          box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.9);
          opacity: 0;
          visibility: hidden;
          transition: opacity 180ms var(--ease), transform 180ms var(--ease), visibility 180ms var(--ease);
          z-index: 50;
        }
        .nav-more.open .nav-dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }
        .nav-dropdown-link {
          display: block;
          width: 100%;
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text);
          opacity: 0.8;
          white-space: nowrap;
          text-decoration: none;
          transition: color 180ms var(--ease), background 180ms var(--ease), opacity 180ms var(--ease);
        }
        .nav-dropdown-link:hover, .nav-dropdown-link:focus-visible {
          color: var(--imperium-gold-light);
          opacity: 1;
          background: rgba(212, 175, 55, 0.08);
          outline: none;
        }
        .nav-dropdown-link.active {
          color: var(--imperium-gold);
          opacity: 1;
          background: rgba(212, 175, 55, 0.1);
        }

        /* ── Right actions ── */
        .nav-right {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
        }

        /* Status pill */
        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.35rem 0.7rem 0.35rem 0.55rem;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.15);
          background: rgba(10, 10, 10, 0.5);
          cursor: pointer;
          font-family: var(--font-body);
          transition: border-color 200ms var(--ease), background 200ms var(--ease);
        }
        .status-pill:hover { border-color: rgba(212, 175, 55, 0.3); background: rgba(212, 175, 55, 0.04); }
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
        .status-text { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.15; }
        .status-label {
          font-size: 0.66rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text);
        }
        .status-pill.on .status-label { color: #34d399; }
        .status-pill.off .status-label { color: #fbbf24; }
        .status-count { font-family: var(--font-mono); font-size: 0.64rem; color: var(--text-muted); }
        @keyframes status-ping {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5); }
          70% { box-shadow: 0 0 0 7px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }

        /* Nav buttons */
        .nav-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.45rem 1rem;
          min-height: 38px;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          border-radius: var(--radius-md);
          border: 1px solid transparent;
          font-family: var(--font-body);
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: all 200ms var(--ease);
        }
        .nav-btn-gold {
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          color: #1a1208;
          box-shadow: 0 4px 16px -4px rgba(212, 175, 55, 0.4);
        }
        .nav-btn-gold:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 20px -4px rgba(212, 175, 55, 0.55);
        }
        .nav-btn-outline {
          background: transparent;
          color: var(--imperium-gold);
          border-color: rgba(212, 175, 55, 0.25);
        }
        .nav-btn-outline:hover {
          background: rgba(212, 175, 55, 0.08);
          border-color: rgba(212, 175, 55, 0.45);
          transform: translateY(-1px);
        }
        .nav-btn-ghost {
          background: transparent;
          color: var(--text);
          border-color: transparent;
        }
        .nav-btn-ghost:hover { color: var(--imperium-gold); }
        .nav-avatar {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 1px solid rgba(212, 175, 55, 0.3);
        }

        /* Mobile toggle */
        .nav-toggle {
          display: none;
          margin-left: auto;
          background: transparent;
          border: 1px solid rgba(212, 175, 55, 0.15);
          border-radius: var(--radius-md);
          width: 42px;
          height: 42px;
          cursor: pointer;
          position: relative;
          flex-shrink: 0;
        }
        .hamburger, .hamburger::before, .hamburger::after {
          content: '';
          position: absolute;
          left: 50%;
          width: 18px;
          height: 2px;
          background: var(--imperium-gold);
          border-radius: 1px;
          transform: translateX(-50%);
          transition: transform 240ms var(--ease), opacity 200ms var(--ease);
        }
        .hamburger { top: 50%; margin-top: -1px; }
        .hamburger::before { top: -6px; }
        .hamburger::after { top: 6px; }
        .hamburger.open { background: transparent; }
        .hamburger.open::before { top: 0; transform: translateX(-50%) rotate(45deg); }
        .hamburger.open::after { top: 0; transform: translateX(-50%) rotate(-45deg); }

        /* Mobile drawer */
        .nav-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(3px);
          opacity: 0;
          pointer-events: none;
          transition: opacity 280ms var(--ease);
          z-index: 70;
        }
        .nav-overlay.open { opacity: 1; pointer-events: auto; }
        .nav-mobile {
          position: fixed;
          top: 0;
          right: 0;
          height: 100vh;
          height: 100dvh;
          width: min(84vw, 340px);
          background: linear-gradient(180deg, rgba(14, 14, 14, 0.99), rgba(8, 8, 8, 0.99));
          border-left: 1px solid rgba(212, 175, 55, 0.2);
          box-shadow: -24px 0 60px -20px rgba(0, 0, 0, 0.9);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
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
          border-bottom: 1px solid rgba(212, 175, 55, 0.1);
        }
        .nav-mobile-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.16em;
          font-size: 0.9rem;
          text-decoration: none;
        }
        .nav-mobile-close {
          background: transparent;
          border: 1px solid rgba(212, 175, 55, 0.15);
          border-radius: 50%;
          width: 42px;
          height: 42px;
          color: var(--imperium-gold);
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: var(--transition);
        }
        .nav-mobile-close:hover { border-color: var(--imperium-gold); }
        .nav-mobile-links { display: flex; flex-direction: column; padding: 0.5rem 0.85rem; }
        .nav-mobile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.9rem 0.75rem;
          color: var(--text);
          font-size: 0.96rem;
          font-weight: 500;
          border-bottom: 1px solid rgba(212, 175, 55, 0.06);
          text-decoration: none;
          transition: var(--transition);
        }
        .nav-mobile-link:hover { color: var(--imperium-gold); background: rgba(212, 175, 55, 0.05); padding-left: 1rem; }
        .nav-mobile-link.active { color: var(--imperium-gold); background: linear-gradient(90deg, rgba(212, 175, 55, 0.12), transparent); }
        .nav-mobile-chev { color: var(--imperium-gold-dark); opacity: 0.6; }
        .nav-mobile .status-pill.mobile {
          margin: 0.5rem 1rem 0;
          align-self: stretch;
          width: auto;
          padding: 0.5rem 0.85rem;
        }
        .nav-mobile .status-pill.mobile .status-label { font-size: 0.8rem; }
        .nav-mobile .status-pill.mobile .status-count { font-size: 0.7rem; }
        .nav-mobile-auth {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          padding: 1rem 1rem 1.6rem;
          margin-top: auto;
        }
        .w-full { width: 100%; }

        /* Responsive */
        @media (max-width: 1100px) {
          .nav-links { display: none; }
          .nav-toggle { display: block; }
        }
        @media (max-width: 900px) {
          .nav-right { display: none; }
          .nav-overlay { display: block; }
        }
        @media (max-width: 480px) {
          .navbar-inner { padding: 0 1rem; }
          .brand-text { font-size: 0.9rem; }
          .brand-logo { width: 34px; height: 34px; }
        }
        @media (pointer: coarse) {
          .nav-btn { min-height: 42px; }
          .nav-mobile-link { min-height: 44px; }
        }
      `}</style>
    </header>
  );
}
