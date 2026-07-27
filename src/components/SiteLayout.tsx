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
}: {
  children: ReactNode;
  width?: 'default' | 'wide' | 'full';
}) {
  const maxW = width === 'full' ? '100%' : width === 'wide' ? '1340px' : '1240px';
  return (
    <div className="site-shell">
      <NavBar />
      <main className="site-main" style={{ maxWidth: maxW }}>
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
        }
      `}</style>
    </div>
  );
}
