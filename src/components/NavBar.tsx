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
    <svg width={size} height={size} viewBox="0 0 127.14 96.36" fill="currentColor" aria-hidden>
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.54,96.3,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,7.08,11.05A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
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
        {/* Brand — just the IMC logo, no text wordmark */}
        <Link href="/" className="brand" onClick={() => setOpen(false)} aria-label="Imperium MC home">
          <Image src="/Logo.png" alt="Imperium MC" width={40} height={40} priority className="brand-logo" />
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
          <Link href="/" className="nav-mobile-brand" onClick={() => setOpen(false)} aria-label="Imperium MC home">
            <Image src="/Logo.png" alt="Imperium MC" width={36} height={36} className="brand-logo" />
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

        /* ── Brand (logo only, no wordmark) ── */
        .brand {
          display: inline-flex;
          align-items: center;
          text-decoration: none;
          flex-shrink: 0;
          padding: 0.35rem 0.5rem;
          border-radius: var(--radius-sm);
        }
        .brand-logo {
          border-radius: 8px;
          width: 40px;
          height: 40px;
          object-fit: cover;
          transition: transform 280ms var(--ease);
          display: block;
        }
        .brand:hover .brand-logo { transform: scale(1.06); }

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
          gap: 0.35rem;
          font-size: 0.82rem;
          font-weight: 600;
          letter-spacing: 0.01em;
          color: var(--text);
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          background: rgba(255, 255, 255, 0.03);
          font-family: inherit;
          cursor: pointer;
          white-space: nowrap;
          text-decoration: none;
          transition: color 200ms var(--ease), background 200ms var(--ease), border-color 200ms var(--ease), transform 200ms var(--ease);
        }
        .nav-pill:hover {
          color: var(--imperium-gold-light);
          background: rgba(212, 175, 55, 0.1);
          border-color: rgba(212, 175, 55, 0.3);
          transform: translateY(-1px);
        }
        .nav-pill.active {
          color: #1a1208;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold));
          border-color: var(--imperium-gold);
          box-shadow: 0 4px 14px -4px rgba(212, 175, 55, 0.5);
        }
        .nav-pill.active:hover {
          color: #1a1208;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold));
          border-color: var(--imperium-gold);
          transform: translateY(-1px);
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
          padding: 0.55rem 0.8rem;
          border-radius: var(--radius-sm);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--text);
          white-space: nowrap;
          text-decoration: none;
          transition: color 180ms var(--ease), background 180ms var(--ease);
        }
        .nav-dropdown-link:hover, .nav-dropdown-link:focus-visible {
          color: var(--imperium-gold-light);
          background: rgba(212, 175, 55, 0.12);
          outline: none;
        }
        .nav-dropdown-link.active {
          color: var(--imperium-gold);
          background: rgba(212, 175, 55, 0.16);
          font-weight: 700;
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
          gap: 0.5rem;
          padding: 0.4rem 0.8rem 0.4rem 0.6rem;
          border-radius: 999px;
          border: 1px solid rgba(212, 175, 55, 0.25);
          background: rgba(10, 10, 10, 0.6);
          cursor: pointer;
          font-family: var(--font-body);
          transition: border-color 200ms var(--ease), background 200ms var(--ease), transform 200ms var(--ease);
        }
        .status-pill:hover { border-color: rgba(212, 175, 55, 0.5); background: rgba(212, 175, 55, 0.08); transform: translateY(-1px); }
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
          font-size: 0.68rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--text);
        }
        .status-pill.on .status-label { color: #34d399; }
        .status-pill.off .status-label { color: #fbbf24; }
        .status-count { font-family: var(--font-mono); font-size: 0.66rem; color: rgba(255, 255, 255, 0.65); }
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
          border-color: rgba(212, 175, 55, 0.5);
          box-shadow: 0 4px 16px -4px rgba(212, 175, 55, 0.4);
        }
        .nav-btn-gold:hover {
          color: #1a1208;
          transform: translateY(-1px);
          box-shadow: 0 8px 24px -6px rgba(212, 175, 55, 0.65);
        }
        .nav-btn-outline {
          background: rgba(212, 175, 55, 0.04);
          color: var(--imperium-gold-light);
          border-color: rgba(212, 175, 55, 0.35);
        }
        .nav-btn-outline:hover {
          background: rgba(212, 175, 55, 0.12);
          border-color: var(--imperium-gold);
          color: var(--imperium-gold-light);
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
          text-decoration: none;
          padding: 0.25rem;
          border-radius: var(--radius-sm);
        }
        .nav-mobile-brand .brand-logo {
          width: 36px;
          height: 36px;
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
          .brand-logo { width: 36px; height: 36px; }
        }
        @media (pointer: coarse) {
          .nav-btn { min-height: 42px; }
          .nav-mobile-link { min-height: 44px; }
        }
      `}</style>
    </header>
  );
}
