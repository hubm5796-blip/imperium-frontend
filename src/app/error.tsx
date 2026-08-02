'use client';

import { useEffect } from 'react';

/**
 * Route-level error boundary for the app router segment.
 * Catches errors thrown by nested routes/layouts while the outer root
 * shell (NavBar, fonts, global CSS) stays mounted. Replaces the blank
 * fallback with a styled card + retry button.
 *
 * See: https://nextjs.org/docs/app/api-reference/file-conventions/error
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface the error in the dev console so it isn't silently swallowed.
    console.error(error);
  }, [error]);

  return (
    <div
      style={{
        maxWidth: '640px',
        margin: '4rem auto',
        padding: '0 1.5rem',
      }}
    >
      <div className="card" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '0.75rem' }}>Something went wrong</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          The realm hit an unexpected snag. You can try again, or return shortly.
        </p>
        <button className="btn btn-gold" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
