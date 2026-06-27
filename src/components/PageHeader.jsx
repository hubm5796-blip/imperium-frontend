'use client';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function PageHeader({ title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
      <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
        {title}
      </h1>
      {subtitle && (
        <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
