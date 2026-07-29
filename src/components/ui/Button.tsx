import Link from 'next/link';
import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react';

/**
 * ImperiumMC shared component kit — Button.
 * Wraps the .btn / .btn-{variant} primitives from globals.css into a typed
 * component. Renders as a <button>, an internal <Link>, or an external <a>
 * depending on the props passed (design system 01-DESIGN-SYSTEM.md §6).
 *
 * One clear primary per action group — never two golds side by side.
 */
export type ButtonVariant = 'gold' | 'outline' | 'blood' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

const sizeClass: Record<ButtonSize, string> = {
  sm: 'btn-sm',
  md: '',
  lg: 'btn-lg',
};

const classes = (variant: ButtonVariant, size: ButtonSize, className?: string) =>
  ['btn', `btn-${variant}`, sizeClass[size], className].filter(Boolean).join(' ');

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps & {
  href: string;
  /** External (http) links render as <a>; internal paths render as next/link. */
  external?: boolean;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  function Button(props, ref) {
    const { variant = 'gold', size = 'md', className, children } = props;

    if ('href' in props && props.href !== undefined) {
      const cls = classes(variant, size, className);
      if (props.external || /^https?:\/\//.test(props.href)) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={props.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cls}
          >
            {children}
          </a>
        );
      }
      return (
        <Link ref={ref as React.Ref<HTMLAnchorElement>} href={props.href} className={cls}>
          {children}
        </Link>
      );
    }

    const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props;
    void _v;
    void _s;
    void _c;
    void _ch;
    void _h;
    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes(variant, size, className)} {...rest}>
        {children}
      </button>
    );
  },
);
