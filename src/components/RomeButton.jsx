'use client';

import { colors } from '@/theme/design-system';

export function RomeButton({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) {
  const baseClasses = 'font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2';

  const variantClasses = {
    primary: `text-white hover:shadow-lg active:scale-95`,
    secondary: `border hover:shadow-md active:scale-95`,
    ghost: `hover:opacity-80 active:scale-95`
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg'
  };

  const getColor = () => {
    if (variant === 'primary') return colors.gold[500];
    if (variant === 'secondary') return colors.charcoal[600];
    return 'transparent';
  };

  const getBorderColor = () => {
    if (variant === 'secondary') return `1px solid ${colors.charcoal[300]}`;
    return 'none';
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      style={{
        backgroundColor: variant === 'primary' ? getColor() : 'transparent',
        color: variant === 'primary' ? 'white' : colors.charcoal[700],
        border: getBorderColor(),
        opacity: disabled || loading ? 0.6 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer'
      }}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="inline-block animate-spin">⚙</span>}
      {children}
    </button>
  );
}
