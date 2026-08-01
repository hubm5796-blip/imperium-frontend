'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export interface StatItem {
  /** Target value to count up to. */
  value: number;
  /** Optional prefix (e.g. '$', '+'). */
  prefix?: string;
  /** Optional suffix (e.g. '+', '%', 'K'). */
  suffix?: string;
  /** Caption shown beneath the number. */
  label: string;
  /** Small accent icon (emoji or glyph). */
  glyph?: string;
  /** Optional link to navigate to when the tile is clicked. */
  href?: string;
}

/**
 * A horizontally-laid stats bar with numbers that count up from zero when the
 * section scrolls into view. Uses requestAnimationFrame with an ease-out curve
 * and degrades to the static value if IntersectionObserver is unavailable.
 *
 * Roman-themed: Cinzel numerals, gold gradient, marble dividers, onyx-glass
 * tiles. Sits below the hero on the landing page.
 */
export default function StatBar({ stats }: { stats: StatItem[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Manual viewport check — works everywhere and catches the "already visible
    // on load" case that IntersectionObserver can miss on some browsers.
    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Start if any part of the statbar is in the viewport (top edge below
      // 90% of viewport height, bottom edge above 10%).
      if (rect.top < vh * 0.9 && rect.bottom > vh * 0.1) {
        setStarted(true);
        return true;
      }
      return false;
    };

    // If already in view on mount, start immediately.
    if (checkVisible()) return;

    // Otherwise, use IntersectionObserver with a low threshold + fallback scroll listener.
    let io: IntersectionObserver | null = null;
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      setStarted(true);
      io?.disconnect();
      window.removeEventListener('scroll', onScroll, { passive: true } as EventListenerOptions);
      window.clearTimeout(fallbackTimer);
    };
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) start();
          }
        },
        { threshold: 0.01 },
      );
      io.observe(el);
    }

    // Fallback scroll listener in case IO doesn't fire (some headless/embedded browsers).
    const onScroll = () => { if (checkVisible()) start(); };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Hard backstop: if nothing triggers within 2.5s, start anyway so the
    // numbers are never permanently stuck at 0.
    const fallbackTimer = window.setTimeout(start, 2500);

    return () => {
      io?.disconnect();
      window.removeEventListener('scroll', onScroll, { passive: true } as EventListenerOptions);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="statbar" ref={ref}>
      {stats.map((s) => {
        const inner = (
          <>
            {s.glyph ? <span className="statbar-glyph" aria-hidden>{s.glyph}</span> : null}
            <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} run={started} />
            <span className="statbar-label">{s.label}</span>
          </>
        );
        return s.href ? (
          <Link href={s.href} className="statbar-tile clickable" key={s.label} aria-label={s.label}>
            {inner}
          </Link>
        ) : (
          <div className="statbar-tile" key={s.label}>{inner}</div>
        );
      })}
      <style jsx>{`
        .statbar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr));
          gap: 1px;
          background: linear-gradient(
            180deg,
            rgba(212, 175, 55, 0.18),
            rgba(212, 175, 55, 0.04)
          );
          border-top: 1px solid var(--border-strong);
          border-bottom: 1px solid var(--border-strong);
          overflow: hidden;
        }
        .statbar-tile {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          padding: clamp(1.75rem, 4vw, 2.75rem) 1rem;
          background:
            radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212, 175, 55, 0.08), transparent 70%),
            var(--imperium-onyx);
          text-align: center;
          transition: background var(--transition);
        }
        .statbar-tile:hover {
          background:
            radial-gradient(ellipse 90% 70% at 50% 0%, rgba(212, 175, 55, 0.16), transparent 70%),
            var(--imperium-charcoal);
        }
        .statbar-glyph {
          font-size: 1.3rem;
          line-height: 1;
          margin-bottom: 0.4rem;
          filter: drop-shadow(0 0 8px rgba(212, 175, 55, 0.4));
        }
        :global(.statbar-num) {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4.5vw, 3rem);
          font-weight: 800;
          line-height: 1;
          background: linear-gradient(135deg, #f5e1a4 0%, var(--imperium-gold) 50%, var(--imperium-gold-dark) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: 0.01em;
        }
        .statbar-label {
          font-size: 0.74rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--text-muted);
        }
        .statbar-tile.clickable {
          cursor: pointer;
          text-decoration: none;
          color: inherit;
        }
        .statbar-tile.clickable:hover {
          transform: translateY(-3px);
        }
        .statbar-tile.clickable:hover .statbar-label {
          color: var(--imperium-gold-light);
        }
        /* Counters stack into a clean 2-up then 1-up grid on small phones */
        @media (max-width: 480px) {
          .statbar { grid-template-columns: repeat(2, 1fr); }
          .statbar-tile { padding: 1.25rem 0.75rem; }
        }
        @media (max-width: 360px) {
          .statbar { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}

/** Counts a number from 0 → value over ~1.6s with an ease-out curve. */
function Counter({
  value,
  prefix = '',
  suffix = '',
  run,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  run: boolean;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!run) return;
    if (value <= 0) {
      setDisplay(value);
      return;
    }
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);

  return (
    <span className="statbar-num">
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}
