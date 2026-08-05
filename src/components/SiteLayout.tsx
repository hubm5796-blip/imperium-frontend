'use client';

import { ReactNode } from 'react';
import NavBar from './NavBar';
import Footer from './Footer';

/**
 * Public-facing page chrome: sticky NavBar + Footer with a centered,
 * responsive content column. Min-height ensures the footer sticks to
 * the bottom on short pages.
 */
export default function SiteLayout({
  children,
  width = 'default',
  notranslate = false,
}: {
  children: ReactNode;
  width?: 'default' | 'wide' | 'full';
  /** When true, adds translate="no" to prevent Google Translate from machine-translating
   *  this page. Used on legal pages (binding terms must stay in original English) and
   *  the dashboard (live game data, UUIDs, numbers would be corrupted by translation). */
  notranslate?: boolean;
}) {
  const maxW = width === 'full' ? '100%' : width === 'wide' ? '1340px' : '1240px';
  return (
    <div className="site-shell" translate={notranslate ? 'no' : undefined}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <NavBar />
      <main id="main-content" className="site-main" style={{ maxWidth: maxW }} tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <style jsx>{`
        .site-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .site-main {
          flex: 1;
          width: 100%;
          margin: 0 auto;
          padding: clamp(2rem, 5vw, 4rem) 1.5rem;
          /* Remove the focus outline we add for the skip-link target;
             the native :focus-visible styling is off for tabIndex=-1. */
          outline: none;
        }
        /* Skip-to-content link — visually hidden until focused by keyboard.
           Styled globally in globals.css under .skip-link:focus. */
        .skip-link {
          position: absolute;
          left: -9999px;
          top: 0;
          z-index: 1000;
        }
      `}</style>
    </div>
  );
}
