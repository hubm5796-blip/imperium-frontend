'use client';
import Link from 'next/link';
const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };
const cosmetics = [
  { name: 'Gold Crown', rarity: 'Legendary', owned: true },
  { name: 'Dragon Wings', rarity: 'Epic', owned: true },
  { name: 'Shadow Cloak', rarity: 'Rare', owned: false },
  { name: 'Crystal Aura', rarity: 'Epic', owned: false },
  { name: 'Obsidian Armor', rarity: 'Legendary', owned: false },
  { name: 'Victory Laurel', rarity: 'Rare', owned: true },
];
export default function Cosmetics() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: colors.cream }}>
            <img src="/logo.png" alt="IMPERIUM" style={{ height: '40px', width: 'auto' }} />
            <span style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, letterSpacing: '1px' }}>IMPERIUM</span>
          </Link>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
            <Link href="/dashboard" style={{ color: colors.cream, textDecoration: 'none' }}>Dashboard</Link>
            <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none' }}>Leaderboards</Link>
            <Link href="/account" style={{ color: colors.cream, textDecoration: 'none' }}>Settings</Link>
          </div>
        </div>
      </nav>
      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>Cosmetics Gallery</h1>
        <p style={{ color: colors.cream, opacity: 0.7, marginBottom: '3rem' }}>Customize your appearance with exclusive items</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {cosmetics.map((item, idx) => (
            <div key={idx} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '1.5rem', textAlign: 'center', cursor: 'pointer', transition: 'all 300ms', opacity: item.owned ? 1 : 0.6 }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>{item.name}</h3>
              <p style={{ fontSize: '0.875rem', color: item.rarity === 'Legendary' ? '#FFD700' : item.rarity === 'Epic' ? '#9D4EDD' : '#4EA8DE', marginBottom: '1rem', fontWeight: 600 }}>{item.rarity}</p>
              <div style={{ fontSize: '0.75rem', color: colors.cream, opacity: 0.7, padding: '0.75rem', backgroundColor: colors.charcoal, borderRadius: '8px', marginBottom: '1rem' }}>
                {item.owned ? '✓ Owned' : 'Locked'}
              </div>
              <button style={{ backgroundColor: item.owned ? colors.gold : colors.gold + '66', color: colors.charcoal, padding: '0.5rem 1rem', border: 'none', borderRadius: '6px', fontWeight: 600, cursor: item.owned ? 'pointer' : 'not-allowed', fontSize: '0.875rem', opacity: item.owned ? 1 : 0.5 }}>
                {item.owned ? 'Equip' : 'Unlock'}
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


