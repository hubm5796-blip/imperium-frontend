'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;
const cosmetics = [
  { name: 'Gold Crown', rarity: 'Legendary', owned: true },
  { name: 'Dragon Wings', rarity: 'Epic', owned: true },
  { name: 'Shadow Cloak', rarity: 'Rare', owned: false },
  { name: 'Crystal Aura', rarity: 'Epic', owned: false },
  { name: 'Obsidian Armor', rarity: 'Legendary', owned: false },
  { name: 'Victory Laurel', rarity: 'Rare', owned: true },
];
export default function Cosmetics() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem', marginTop: 0 }}>Cosmetics (Coming at Launch)</h1>
        <p style={{ color: c.cream, opacity: 0.7, marginBottom: '3rem', fontSize: isMobile ? '0.95rem' : '1rem' }}>Customize your appearance with 50+ exclusive cosmetics earned through gameplay.</p>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(250px, 1fr))', gap: isMobile ? '1rem' : '1.5rem' }}>
          {cosmetics.map((item, idx) => (
            <div key={idx} style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '1.5rem', textAlign: 'center', cursor: 'pointer', transition: theme.transitions.normal, opacity: item.owned ? 1 : 0.6 }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = c.border; e.currentTarget.style.transform = 'none'; }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
              <h3 style={{ fontSize: isMobile ? '1rem' : '1.125rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>{item.name}</h3>
              <p style={{ fontSize: '0.875rem', color: item.rarity === 'Legendary' ? '#FFD700' : item.rarity === 'Epic' ? '#9D4EDD' : '#4EA8DE', marginBottom: '1rem', fontWeight: 600 }}>{item.rarity}</p>
              <div style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.7, padding: '0.75rem', backgroundColor: c.background.secondary, borderRadius: theme.radius.md, marginBottom: '1rem' }}>
                {item.owned ? '✓ Owned' : 'Locked'}
              </div>
              <button style={{ backgroundColor: item.owned ? c.gold : c.borderLight, color: c.background.secondary, padding: '0.5rem 1rem', border: 'none', borderRadius: theme.radius.md, fontWeight: 600, cursor: item.owned ? 'pointer' : 'not-allowed', fontSize: '0.875rem', opacity: item.owned ? 1 : 0.5, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {item.owned ? 'Equip' : 'Unlock'}
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}


