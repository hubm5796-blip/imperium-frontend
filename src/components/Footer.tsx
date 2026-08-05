'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  DISCORD_URL,
  TWITTER_URL,
  YOUTUBE_URL,
  TIKTOK_URL,
  NAV_ITEMS,
  SERVER_IP,
} from '@/lib/site';
import LanguageSwitcher from './LanguageSwitcher';

/* A subset of NAV_ITEMS for the "Quick Links" column — the full game pages. */
const QUICK_LINKS = NAV_ITEMS;

const SUPPORT_LINKS: { label: string; href: string }[] = [
  { label: 'Support Center', href: '/support' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Community', href: '/community' },
  { label: 'Blog & Updates', href: '/blog' },
  { label: 'Live Stats', href: '/stats' },
];

const LEGAL_LINKS: { label: string; href: string }[] = [
  { label: 'Terms of Service', href: '/legal/terms' },
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'EULA', href: '/legal/eula' },
  { label: 'Refund Policy', href: '/legal/refunds' },
  { label: 'Cookie Policy', href: '/legal/cookies' },
  { label: 'Copyright Policy', href: '/legal/copyright' },
  { label: 'PayNow Compliance', href: '/legal/paynow' },
];

const SOCIALS: {
  label: string;
  href: string;
  icon: 'discord' | 'tiktok' | 'youtube' | 'x';
}[] = [
  { label: 'Discord', href: DISCORD_URL, icon: 'discord' },
  { label: 'TikTok', href: TIKTOK_URL, icon: 'tiktok' },
  { label: 'YouTube', href: YOUTUBE_URL, icon: 'youtube' },
  { label: 'X / Twitter', href: TWITTER_URL, icon: 'x' },
];

function SocialIcon({ name }: { name: 'discord' | 'tiktok' | 'youtube' | 'x' }) {
  switch (name) {
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M20.317 4.369A19.79 19.79 0 0 0 15.885 3c-.21.375-.444.882-.608 1.283a18.27 18.27 0 0 0-5.554 0A12.6 12.6 0 0 0 9.11 3 19.74 19.74 0 0 0 4.677 4.37C1.7 8.81.875 13.13 1.287 17.39a19.9 19.9 0 0 0 6.073 3.058c.49-.667.927-1.376 1.302-2.122a12.9 12.9 0 0 1-2.05-.978c.172-.125.34-.255.502-.39a14.2 14.2 0 0 0 12.07 0c.164.139.332.269.502.39-.653.385-1.343.713-2.053.98.375.745.81 1.453 1.302 2.121a19.84 19.84 0 0 0 6.075-3.057c.485-4.945-.829-9.226-3.493-13.021ZM8.02 14.86c-1.182 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.955 2.42-2.157 2.42Zm7.96 0c-1.183 0-2.157-1.083-2.157-2.42 0-1.336.955-2.42 2.157-2.42 1.21 0 2.176 1.094 2.157 2.42 0 1.337-.946 2.42-2.157 2.42Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14c.5-1.88.5-5.8.5-5.8s0-3.92-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
  }
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Gold accent top border */}
      <div className="footer-accent" aria-hidden />

      <div className="footer-inner">
        {/* ── Newsletter strip ── */}
        <div className="footer-newsletter">
          <div className="footer-newsletter-text">
            <h3 className="footer-newsletter-title">Join the Legion&apos;s Dispatch</h3>
            <p className="footer-newsletter-sub">
              Roadmap reveals, beta keys, and Roman lore — straight to your inbox. No spam, ever.
            </p>
          </div>
          <form className="footer-newsletter-form" onSubmit={onSubscribe}>
            {subscribed ? (
              <span className="footer-newsletter-done" role="status">
                <span aria-hidden>✦</span> Ave! You&apos;re on the list.
              </span>
            ) : (
              <>
                <input
                  type="email"
                  className="footer-newsletter-input"
                  placeholder="patrician@example.com"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-gold footer-newsletter-btn">
                  Enlist
                </button>
              </>
            )}
          </form>
        </div>

        <div className="divider-laurel footer-divider" aria-hidden>
          <span>✦</span>
        </div>

        {/* ── 4-column grid ── */}
        <div className="footer-grid">
          {/* Col 1: Brand + Social */}
          <div className="footer-brand">
            <div className="footer-brand-row">
              <span className="footer-seal" aria-hidden>
                <Image src="/Logo.png" alt="" width={34} height={34} className="brand-logo" />
              </span>
              <div className="footer-brand-text">
                <span className="footer-brand-name">IMPERIUM MC</span>
                <span className="footer-brand-tagline">Roma Aeterna</span>
              </div>
            </div>
            <p className="footer-tagline">
              A Rome-themed OP prison with grind-based progression, a true economy, and supporter
              perks that enhance your journey. Climb the ranks.
            </p>
            <div className="footer-socials" aria-label="Social media">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social"
                  aria-label={s.label}
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <nav className="footer-col" aria-label="Quick links">
            <h3 className="footer-heading">Quick Links</h3>
            {QUICK_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Col 3: Support */}
          <nav className="footer-col" aria-label="Support">
            <h3 className="footer-heading">Support</h3>
            {SUPPORT_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Col 4: Legal */}
          <nav className="footer-col" aria-label="Legal">
            <h3 className="footer-heading">Legal</h3>
            {LEGAL_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
            <span className="footer-mojang">
              Not affiliated with or endorsed by Mojang AB or Microsoft.
              <br />
              Imperium MC is a Rome-themed OP Prison server and is not affiliated with,
              connected to, or endorsed by any other server of a similar name.
            </span>
          </nav>
        </div>

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <div className="footer-bottom-left">
            <p>© {year} Imperium MC · Roma Aeterna. All rights reserved.</p>
            <p className="footer-sub">
              Grind-Based · Rome-Themed · Supporter Perks · Coming 2026
            </p>
            <p className="footer-server">
              Play at <span className="footer-server-ip">{SERVER_IP}</span>
            </p>
          </div>
          <div className="footer-bottom-right">
            {/* Language switcher — notranslate so it stays functional in all languages */}
            <div className="notranslate" translate="no">
              <LanguageSwitcher />
            </div>
            <a
              href="https://paynow.gg/legal/terms-of-use"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-paynow"
              title="Payments powered by PayNow — Terms of Service"
            >
              <span className="footer-paynow-label">Powered by</span>
              <span className="footer-paynow-name">PayNow</span>
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          position: relative;
          background:
            radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212, 175, 55, 0.06), transparent 60%),
            linear-gradient(180deg, transparent, rgba(8, 8, 8, 0.95));
          padding: 0 1.5rem 2rem;
          margin-top: auto;
        }
        /* Gold gradient accent line along the very top of the footer */
        .footer-accent {
          height: 3px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--imperium-gold-dark) 15%,
            var(--imperium-gold) 50%,
            var(--imperium-gold-dark) 85%,
            transparent
          );
          box-shadow: 0 0 18px rgba(212, 175, 55, 0.4);
        }
        .footer-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding-top: 2.5rem;
        }

        /* ── Newsletter ── */
        .footer-newsletter {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          padding: 1.75rem 2rem;
          margin-bottom: 0.5rem;
          background: linear-gradient(135deg, rgba(26, 25, 23, 0.7), rgba(18, 18, 18, 0.5));
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          backdrop-filter: blur(12px);
          flex-wrap: wrap;
        }
        .footer-newsletter-text { max-width: 440px; }
        .footer-newsletter-title {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--imperium-gold);
          margin-bottom: 0.3rem;
        }
        .footer-newsletter-sub {
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.6;
        }
        .footer-newsletter-form {
          display: flex;
          gap: 0.6rem;
          flex: 1;
          min-width: 260px;
          max-width: 420px;
        }
        .footer-newsletter-input {
          flex: 1;
          padding: 0.75rem 1rem;
          background: rgba(10, 10, 10, 0.6);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--text);
          font-family: var(--font-body);
          font-size: 0.92rem;
          min-height: 48px;
          transition: var(--transition);
        }
        .footer-newsletter-input:focus {
          outline: none;
          border-color: var(--imperium-gold);
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
        }
        .footer-newsletter-input::placeholder { color: var(--text-dim); }
        .footer-newsletter-btn {
          min-height: 48px;
          padding: 0.75rem 1.5rem;
          white-space: nowrap;
        }
        .footer-newsletter-done {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-display);
          color: var(--imperium-gold);
          font-size: 0.98rem;
          padding: 0.5rem 0;
        }

        .footer-divider { margin: 2rem 0; }

        /* ── 4-column grid ── */
        .footer-grid {
          display: grid;
          grid-template-columns: 1.7fr 1fr 1fr 1fr;
          gap: 2.5rem;
          padding-bottom: 2.5rem;
        }

        /* Brand column */
        .footer-brand-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .footer-seal {
          display: grid;
          place-items: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 25%, rgba(212, 175, 55, 0.25), rgba(18, 18, 18, 0.6) 70%);
          border: 1px solid var(--border-strong);
          box-shadow: inset 0 0 12px rgba(212, 175, 55, 0.15);
          flex-shrink: 0;
        }
        .brand-logo {
          border-radius: 6px;
          height: 26px;
          width: 26px;
          object-fit: cover;
        }
        .footer-brand-text {
          display: flex;
          flex-direction: column;
          line-height: 1.1;
        }
        .footer-brand-name {
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.16em;
          font-size: 1.05rem;
          background: linear-gradient(135deg, #f5e1a4 0%, var(--imperium-gold) 50%, var(--imperium-gold-dark) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .footer-brand-tagline {
          font-family: var(--font-display);
          font-size: 0.64rem;
          font-weight: 600;
          letter-spacing: 0.42em;
          text-transform: uppercase;
          color: var(--imperium-gold-dark);
          margin-left: 1px;
        }
        .footer-tagline {
          color: var(--text-muted);
          font-size: 0.88rem;
          line-height: 1.7;
          max-width: 36ch;
          margin-bottom: 1.25rem;
        }
        .footer-socials {
          display: flex;
          gap: 0.6rem;
        }
        .footer-social {
          display: grid;
          place-items: center;
          /* 44px touch target (WCAG 2.5.5) */
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--border);
          background: rgba(10, 10, 10, 0.5);
          color: var(--text-muted);
          transition: var(--transition);
        }
        .footer-social svg {
          width: 18px;
          height: 18px;
        }
        .footer-social:hover {
          color: var(--imperium-gold);
          border-color: var(--border-strong);
          background: rgba(212, 175, 55, 0.12);
          transform: translateY(-3px);
          box-shadow: 0 8px 18px -8px rgba(212, 175, 55, 0.4);
        }

        /* Link columns */
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 0.05rem;
        }
        .footer-heading {
          font-family: var(--font-display);
          font-size: 0.74rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--imperium-gold);
          margin-bottom: 0.85rem;
          padding-bottom: 0.6rem;
          border-bottom: 1px solid rgba(212, 175, 55, 0.15);
        }
        /* .footer-link styles moved to globals.css — styled-jsx scoping bug
           prevents them from applying to next/link <a> elements. */
        .footer-mojang {
          font-size: 0.76rem;
          color: var(--text-dim);
          line-height: 1.5;
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(212, 175, 55, 0.1);
        }

        /* ── Bottom bar ── */
        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border);
          flex-wrap: wrap;
        }
        .footer-bottom-left p {
          color: var(--text-muted);
          font-size: 0.82rem;
          margin: 0.12rem 0;
        }
        .footer-sub {
          font-size: 0.74rem !important;
          opacity: 0.75;
          letter-spacing: 0.05em;
        }
        .footer-server {
          font-size: 0.78rem !important;
          color: var(--text-dim);
        }
        .footer-server-ip {
          font-family: var(--font-mono);
          color: var(--imperium-gold);
        }
        .footer-bottom-right { flex-shrink: 0; }

        /* PayNow badge */
        .footer-paynow {
          display: inline-flex;
          flex-direction: column;
          align-items: flex-end;
          line-height: 1.1;
          padding: 0.5rem 0.9rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: rgba(10, 10, 10, 0.5);
        }
        .footer-paynow-label {
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-dim);
        }
        .footer-paynow-name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.92rem;
          letter-spacing: 0.04em;
          background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* ── Responsive ── */
        @media (max-width: 980px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
          .footer-brand {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 720px) {
          .footer-newsletter {
            flex-direction: column;
            align-items: stretch;
            padding: 1.4rem 1.25rem;
          }
          .footer-newsletter-form { max-width: none; min-width: 0; }
        }
        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
          }
          /* Newsletter input + button stack on the narrowest phones */
          .footer-newsletter-form {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
