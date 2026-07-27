'use client';

import Link from 'next/link';
import Image from 'next/image';

const COLS: { heading: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    heading: 'Realm',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Features', href: '/features' },
      { label: 'Progression', href: '/progression' },
      { label: 'Economy', href: '/economy' },
      { label: 'Leaderboards', href: '/leaderboards' },
    ],
  },
  {
    heading: 'Play',
    links: [
      { label: 'Store', href: '/store' },
      { label: 'Login', href: '/login' },
      { label: 'Dashboard', href: '/dashboard' },
      { label: 'Link Account', href: '/dashboard/link' },
    ],
  },
  {
    heading: 'Community',
    links: [
      { label: 'Discord', href: 'https://discord.gg/9qdP3Uqx3q', external: true },
      { label: 'X / Twitter', href: 'https://x.com/PlayImperiumMC', external: true },
      { label: 'YouTube', href: 'https://www.youtube.com/@PlayImperiumMC', external: true },
      { label: 'TikTok', href: 'https://www.tiktok.com/@playimperium_mc', external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <Image src="/logo.webp" alt="Imperium MC" width={40} height={40} className="brand-logo" />
              <span className="footer-brand-name">IMPERIUM</span>
            </div>
            <p className="footer-tagline">
              A Rome-themed OP prison where grind matters more than gold. Rise from Plebeian to
              Emperor. Zero pay-to-win.
            </p>
            <a
              href="https://discord.gg/9qdP3Uqx3q"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-sm footer-cta"
            >
              Join the Legion
            </a>
          </div>

          <div className="footer-cols">
            {COLS.map((col) => (
              <nav key={col.heading} className="footer-col" aria-label={col.heading}>
                <h3 className="footer-heading">{col.heading}</h3>
                {col.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-link"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href} className="footer-link">
                      {link.label}
                    </Link>
                  )
                )}
              </nav>
            ))}
          </div>
        </div>

        <div className="divider-laurel" aria-hidden>
          <span>✦</span>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Imperium MC. All rights reserved.</p>
          <p className="footer-sub">Grind-Based · Rome-Themed · Zero Pay-to-Win · Coming 2026</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(180deg, transparent, rgba(10, 10, 10, 0.9));
          border-top: 1px solid var(--border);
          padding: 3.5rem 1.5rem 2rem;
        }
        .footer-inner {
          max-width: 1240px;
          margin: 0 auto;
        }
        .footer-top {
          display: grid;
          grid-template-columns: 1.4fr 2fr;
          gap: 3rem;
        }
        .footer-brand-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          margin-bottom: 0.85rem;
        }
        .brand-logo {
          border-radius: 6px;
        }
        .footer-brand-name {
          font-family: var(--font-display);
          font-weight: 800;
          letter-spacing: 0.2em;
          color: var(--imperium-gold);
          font-size: 1.1rem;
        }
        .footer-tagline {
          color: var(--text-muted);
          font-size: 0.9rem;
          line-height: 1.7;
          max-width: 34ch;
          margin-bottom: 1.25rem;
        }
        .footer-cta {
          min-height: 40px;
        }
        .btn-sm {
          padding: 0.5rem 1.1rem;
          font-size: 0.85rem;
        }
        .footer-cols {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .footer-col {
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }
        .footer-heading {
          font-family: var(--font-display);
          font-size: 0.78rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--imperium-gold);
          margin-bottom: 0.75rem;
        }
        .footer-link {
          color: var(--text);
          opacity: 0.75;
          font-size: 0.9rem;
          padding: 0.45rem 0;
          transition: var(--transition);
        }
        .footer-link:hover {
          opacity: 1;
          color: var(--imperium-gold);
          transform: translateX(3px);
        }
        .footer-bottom {
          text-align: center;
          padding-top: 1rem;
        }
        .footer-bottom p {
          color: var(--text-muted);
          font-size: 0.85rem;
          margin: 0.15rem 0;
        }
        .footer-sub {
          font-size: 0.78rem !important;
          opacity: 0.7;
          letter-spacing: 0.05em;
        }
        @media (max-width: 820px) {
          .footer-top {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
        @media (max-width: 560px) {
          .footer-cols {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </footer>
  );
}
