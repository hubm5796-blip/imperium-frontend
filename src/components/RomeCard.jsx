'use client';

import { colors } from '@/theme/design-system';

export function RomeCard({ children, className = '' }) {
  return (
    <div
      className={`rounded-lg border p-6 transition-all hover:shadow-md ${className}`}
      style={{
        backgroundColor: 'white',
        borderColor: `rgba(212, 175, 55, 0.1)`,
        borderWidth: '1px'
      }}
    >
      {children}
    </div>
  );
}

export function RomeStatCard({ label, value, unit = '', color = 'gold' }) {
  const colorMap = {
    gold: colors.gold[500],
    burgundy: colors.burgundy[500],
    charcoal: colors.charcoal[600]
  };

  return (
    <RomeCard className="text-center">
      <div className="text-sm font-medium mb-2" style={{ color: colors.charcoal[600] }}>
        {label}
      </div>
      <div className="text-3xl font-bold" style={{ color: colorMap[color], fontFamily: 'monospace' }}>
        {value}
      </div>
      {unit && (
        <div className="text-xs mt-1" style={{ color: colors.charcoal[500] }}>
          {unit}
        </div>
      )}
    </RomeCard>
  );
}
