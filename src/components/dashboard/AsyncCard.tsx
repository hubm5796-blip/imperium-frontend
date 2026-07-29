'use client';

import { ReactNode, useEffect, useState } from 'react';
import { Icon } from '@/components/ui';

interface AsyncCardProps {
  /** Async function that loads the data. */
  load: () => Promise<unknown>;
  /** Render the loaded data. */
  children: (data: unknown) => ReactNode;
  /** Optional refresh key - reloads when it changes. */
  deps?: unknown[];
  /** Hide the surrounding card chrome and just manage state. */
  bare?: boolean;
}

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: unknown };

/**
 * Loads async data with loading + error states. Typing is intentionally
 * loose (unknown); call sites cast to their concrete payload type.
 */
export default function AsyncCard({ load, children, deps = [], bare = false }: AsyncCardProps) {
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    load()
      .then((data) => {
        if (!cancelled) setState({ status: 'success', data });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Failed to load data.';
          setState({ status: 'error', message });
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  if (state.status === 'loading') {
    return (
      <div className="async-card">
        <div className="skeleton" style={{ height: '1.25rem', width: '40%', marginBottom: '1.5rem' }} />
        <div className="async-grid">
          {[0, 1, 2].map((i) => (
            <div key={i} className="skeleton" style={{ height: '5.5rem' }} />
          ))}
        </div>
        <style jsx>{`
          .async-card {
            background: var(--bg-card);
            backdrop-filter: blur(14px);
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            padding: 1.75rem;
          }
          .async-grid {
            display: grid;
            gap: 1rem;
            grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          }
        `}</style>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div className="async-error">
        <div className="async-error-icon" aria-hidden>
          <Icon name="alert" size={28} />
        </div>
        <h3>Could not load data</h3>
        <p>{state.message}</p>
        <style jsx>{`
          .async-error {
            background: var(--bg-card);
            border: 1px solid rgba(239, 68, 68, 0.35);
            border-radius: var(--radius-lg);
            padding: 2.5rem;
            text-align: center;
          }
          .async-error-icon {
            font-size: 2rem;
            margin-bottom: 0.5rem;
          }
          h3 {
            color: var(--imperium-gold);
            margin-bottom: 0.5rem;
          }
          p {
            color: var(--text-muted);
            font-size: 0.9rem;
          }
        `}</style>
      </div>
    );
  }

  if (bare) return <>{children(state.data)}</>;
  return <div>{children(state.data)}</div>;
}
