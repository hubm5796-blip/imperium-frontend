import { HTMLAttributes, ReactNode } from 'react';

/**
 * Card — the charcoal-glass surface (design system §6). Replaces the duplicated
 * inline .card markup across pages. `hover` adds the lift + gold glow; `accent`
 * adds the gold top hairline.
 */
interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  accent?: boolean;
  children: ReactNode;
}

export function Card({ hover = false, accent = false, className, children, ...rest }: CardProps) {
  return (
    <div
      className={['card', hover ? 'card-hover' : '', accent ? 'card-accent' : '', className]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </div>
  );
}

/** A titled card header row: eyebrow + Cinzel display-sm title (§6). */
export function CardHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="card-header">
      <div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h3 className="card-title">{title}</h3>
      </div>
      {action}
    </div>
  );
}
