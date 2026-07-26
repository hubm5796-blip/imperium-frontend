'use client';

import { CSSProperties, ReactNode, useEffect, useState } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

interface AsyncCardProps {
  /** Async function that loads the data. */
  load: () => Promise<unknown>;
  /** Render the loaded data. */
  children: (data: unknown) => ReactNode;
  /** Optional refresh key - reloads when it changes. */
  deps?: unknown[];
}

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: unknown };

/**
 * Loads async data with loading + error states rendered in a themed card.
 * The `load`/`children` props are typed loosely (unknown) on purpose so the
 * component stays simple; call sites cast to their concrete payload type.
 */
export default function AsyncCard({ load, children, deps = [] }: AsyncCardProps) {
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
      <div style={cardStyle}>
        <div style={{ ...skeleton, height: '1.25rem', width: '40%', marginBottom: '1.5rem' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ ...skeleton, height: '5rem' }} />
          ))}
        </div>
      </div>
    );
  }

  if (state.status === 'error') {
    return (
      <div style={{ ...cardStyle, borderColor: c.status.error + '55', textAlign: 'center' }}>
        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }} aria-hidden>⚠</div>
        <h3 style={{ color: c.gold, marginBottom: '0.5rem' }}>Could not load data</h3>
        <p style={{ color: c.cream, opacity: 0.8, fontSize: '0.9rem' }}>{state.message}</p>
      </div>
    );
  }

  return <div style={cardStyle}>{children(state.data)}</div>;
}

const cardStyle: CSSProperties = {
  backgroundColor: c.charcoal,
  border: '1px solid ' + c.border,
  borderRadius: theme.radius.lg,
  padding: '1.75rem',
};

const skeleton: CSSProperties = {
  backgroundColor: c.darkCharcoal,
  borderRadius: theme.radius.md,
  opacity: 0.6,
};
