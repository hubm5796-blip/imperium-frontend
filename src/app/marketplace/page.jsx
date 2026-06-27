'use client';
import Link from 'next/link';
import { colors } from '@/lib/gamedata';

export default function Marketplace() {
  const items = [
    { name: 'Imperial Crown', rarity: 'Legendary' },
    { name: 'Laurel Wreath', rarity: 'Epic' },
    { name: 'Purple Toga', rarity: 'Rare' },
    { name: 'Golden Armor', rarity: 'Legendary' },
    { name: 'Centurion Helmet', rarity: 'Epic' },
    { name: 'Senator Robes', rarity: 'Epic' },
  ];

  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <Link href="/player/dashboard" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Dashboard</Link>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: colors.darkCharcoal, fontFamily: 'Georgia, serif', marginTop: 0 }}>Marketplace</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {items.map((item, i) => (
            <div key={i} style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
              <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.15)', color: colors.gold, padding: '0.75rem', borderRadius: '0.5rem', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1rem', display: 'inline-block' }}>
                {item.rarity}
              </div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: colors.darkCharcoal, margin: '0 0 0.5rem 0' }}>{item.name}</h3>
              <p style={{ fontSize: '0.85rem', color: colors.charcoal, margin: 0 }}>Coming soon. Details subject to change.</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


