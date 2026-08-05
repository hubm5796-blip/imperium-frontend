'use client';

import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';

/** Makes the whole card background navigate to the tier's detail page —
 *  clicks inside interactive descendants (buttons, links, inputs) are left
 *  alone since those already stopPropagation or handle their own nav. */
export default function RankCardLink({
  href,
  className,
  style,
  children,
}: {
  href: string;
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
}) {
  const router = useRouter();

  function onClick(e: React.MouseEvent<HTMLElement>) {
    if ((e.target as HTMLElement).closest('button, a, input, label')) return;
    router.push(href);
  }

  return (
    <article className={className} style={style} onClick={onClick} role="link" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') router.push(href); }}>
      {children}
    </article>
  );
}
