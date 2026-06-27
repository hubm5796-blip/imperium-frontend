'use client';

import { colors } from '@/theme/design-system';

export function RomeInput({ label, type = 'text', placeholder = '', error = '', ...props }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: colors.charcoal[700] }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2"
        style={{
          borderColor: error ? colors.burgundy[500] : `rgba(212, 175, 55, 0.2)`,
          color: colors.charcoal[800],
          backgroundColor: 'white',
          ringColor: colors.gold[500]
        }}
        {...props}
      />
      {error && (
        <p className="text-sm mt-1" style={{ color: colors.burgundy[500] }}>
          {error}
        </p>
      )}
    </div>
  );
}

export function RomeSelect({ label, options = [], error = '', ...props }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: colors.charcoal[700] }}>
          {label}
        </label>
      )}
      <select
        className="w-full px-4 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2"
        style={{
          borderColor: error ? colors.burgundy[500] : `rgba(212, 175, 55, 0.2)`,
          color: colors.charcoal[800],
          backgroundColor: 'white'
        }}
        {...props}
      >
        <option value="">Select an option...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-sm mt-1" style={{ color: colors.burgundy[500] }}>
          {error}
        </p>
      )}
    </div>
  );
}

export function RomeTextarea({ label, placeholder = '', error = '', rows = 4, ...props }) {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: colors.charcoal[700] }}>
          {label}
        </label>
      )}
      <textarea
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2"
        style={{
          borderColor: error ? colors.burgundy[500] : `rgba(212, 175, 55, 0.2)`,
          color: colors.charcoal[800],
          backgroundColor: 'white',
          fontFamily: 'inherit'
        }}
        {...props}
      />
      {error && (
        <p className="text-sm mt-1" style={{ color: colors.burgundy[500] }}>
          {error}
        </p>
      )}
    </div>
  );
}
