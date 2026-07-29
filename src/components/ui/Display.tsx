import { ReactNode } from 'react';

/**
 * Display primitives — the small uppercase gold label (Eyebrow), a Roman-numeral
 * status pill (StatusPill), and the signature laurel divider. All consume the
 * globals.css token classes (design system §6).
 */

/** Small uppercase gold label above section titles — a signature Imperium motif. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={['eyebrow', className].filter(Boolean).join(' ')}>{children}</span>;
}

/** Tiny rounded status label. variant → color (§6 pills). */
export type PillVariant = 'gold' | 'dim' | 'blood';

const pillClass: Record<PillVariant, string> = {
  gold: 'pill pill-gold',
  dim: 'pill pill-dim',
  blood: 'pill pill-blood',
};

export function StatusPill({
  variant = 'gold',
  children,
  className,
}: {
  variant?: PillVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={[pillClass[variant], className].filter(Boolean).join(' ')}>{children}</span>
  );
}

/** Thin gold rule broken by a centered laurel/SPQR mark — section separator. */
export function DividerLaurel({ mark = '✦', className }: { mark?: string; className?: string }) {
  return (
    <div className={['divider-laurel', className].filter(Boolean).join(' ')} aria-hidden>
      <span className="divider-laurel-mark">{mark}</span>
    </div>
  );
}
