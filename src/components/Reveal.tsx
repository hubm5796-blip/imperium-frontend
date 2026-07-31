'use client';

import { useEffect, useRef, useState, ReactNode, CSSProperties } from 'react';
import type React from 'react';

/**
 * Fades + slides its children in when scrolled into view.
 * Uses IntersectionObserver (cheap, CSS-driven) and degrades to
 * visible immediately when unsupported.
 *
 * An optional `style` prop is merged with the reveal animation styles, so
 * callers can set custom properties (e.g. CSS variables like `--cat-accent`)
 * on the animated element itself.
 */
export default function Reveal({
  children,
  delay = 0,
  as: Tag = 'div',
  className = '',
  style,
}: {
  children: ReactNode;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Component = Tag as any;
  return (
    <Component
      ref={ref as any}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 700ms var(--ease) ${delay}ms, transform 700ms var(--ease) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </Component>
  );
}
