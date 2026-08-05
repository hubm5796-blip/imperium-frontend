'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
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
  const [morePinned, setMorePinned] = useState(false); // click-to-stick: stays open until clicked again
  const [scrolled, setScrolled] = useState(false);
  const [status, setStatus] = useState<ServerStatus | null>(null);
  const [copied, setCopied] = useState(false);
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { count, toggle: toggleCart } = useCart();
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { setMoreOpen(false); setMorePinned(false); }, [pathname]);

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
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
        setMorePinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMoreOpen(false); setMorePinned(false); } };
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

  // Discord and webcode are both just sign-in methods for the same Minecraft
  // account — always show the MC skin head, not whichever login method
  // happens to have its own avatar. mc-heads.net renders it from the UUID,
  // no API key needed.
  const avatarUrl = user?.minecraft?.uuid ? `https://mc-heads.net/avatar/${user.minecraft.uuid}/22` : null;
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
            onMouseEnter={() => { if (!morePinned) setMoreOpen(true); }}
            onMouseLeave={() => { if (!morePinned) setMoreOpen(false); }}>
            <button type="button" className="nav-pill nav-more-trigger" aria-haspopup="true" aria-expanded={moreOpen}
              onClick={(e) => {
                e.stopPropagation();
                setMorePinned((p) => {
                  const next = !p;
                  setMoreOpen(next);
                  return next;
                });
              }}>
              More <svg width="10" height="10" viewBox="0 0 12 12" className="nav-chev"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <div className="nav-dropdown" role="menu"
              onClick={(e) => e.stopPropagation()}>
              {NAV_SECONDARY.map((item) => (
                <Link key={item.href} href={item.href} role="menuitem"
                  className={`nav-dropdown-link ${isActive(item.href) ? 'active' : ''}`}
                  onClick={() => { setMoreOpen(false); setMorePinned(false); }}>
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
            <Link href="/login" className="nav-btn nav-btn-outline">Login</Link>
          )}

          <button type="button" className="nav-cart-btn" onClick={toggleCart} aria-label={`Cart (${count} items)`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {count > 0 ? <span className="nav-cart-badge">{count}</span> : null}
          </button>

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
            <Link href="/login" className="nav-btn nav-btn-outline w-full">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}
