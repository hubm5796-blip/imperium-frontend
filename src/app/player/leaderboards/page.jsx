'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors } from '@/lib/gamedata';

export default function LeaderboardsPage() {
  const router = useRouter();

  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { router.push('/'); }} style={{ color: colors.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
          <Link href="/player/dashboard" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Overview</Link>
          <Link href="/player/cosmetics" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Cosmetics</Link>
          <Link href="/player/story" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Story</Link>
          <Link href="/player/tournaments" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Tournaments</Link>
          <Link href="/player/leaderboards" style={{ color: colors.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${colors.gold}`, paddingBottom: '0.5rem' }}>Leaderboards</Link>
          <Link href="/player/guild" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Guild</Link>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Leaderboards</h1>
        <p style={{ fontSize: '1.1rem', color: colors.charcoal, opacity: 0.75, marginBottom: '2rem' }}>
          Track your rank against other players. Compete across multiple categories and see where you stand in the Imperium hierarchy.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: colors.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Your Rank Position</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: colors.gold, margin: 0 }}>—</p>
          </div>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: colors.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Wealth Ranking</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: colors.gold, margin: 0 }}>—</p>
          </div>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: colors.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Playtime Rank</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: colors.gold, margin: 0 }}>—</p>
          </div>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: colors.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Cosmetics Rarity</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: colors.gold, margin: 0 }}>—</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>👑</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.darkCharcoal, margin: 0 }}>Rank Leaderboard</h2>
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[1, 2, 3, 4, 5].map((pos) => (
                <div key={pos} style={{ display: 'grid', gridTemplateColumns: '30px 1fr auto', gap: '0.75rem', alignItems: 'center', padding: '0.75rem', backgroundColor: 'rgba(212, 165, 79, 0.05)', borderRadius: '0.5rem' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: colors.gold, margin: 0 }}>#{ pos}</p>
                  <p style={{ fontSize: '0.9rem', color: colors.charcoal, margin: 0 }}>Player {pos}</p>
                  <p style={{ fontSize: '0.85rem', color: colors.charcoal, opacity: 0.6, margin: 0 }}>Rank {20 + pos * 2}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>💰</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.darkCharcoal, margin: 0 }}>Wealth Leaderboard</h2>
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[1, 2, 3, 4, 5].map((pos) => (
                <div key={pos} style={{ display: 'grid', gridTemplateColumns: '30px 1fr auto', gap: '0.75rem', alignItems: 'center', padding: '0.75rem', backgroundColor: 'rgba(212, 165, 79, 0.05)', borderRadius: '0.5rem' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: colors.gold, margin: 0 }}>#{ pos}</p>
                  <p style={{ fontSize: '0.9rem', color: colors.charcoal, margin: 0 }}>Player {pos}</p>
                  <p style={{ fontSize: '0.85rem', color: colors.charcoal, opacity: 0.6, margin: 0 }}>{(1000000 * pos).toLocaleString()}D</p>
                </div>
              ))}
            </div>
          </div>

          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '1.5rem' }}>✨</div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.darkCharcoal, margin: 0 }}>Cosmetics Rarity</h2>
            </div>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {[1, 2, 3, 4, 5].map((pos) => (
                <div key={pos} style={{ display: 'grid', gridTemplateColumns: '30px 1fr auto', gap: '0.75rem', alignItems: 'center', padding: '0.75rem', backgroundColor: 'rgba(212, 165, 79, 0.05)', borderRadius: '0.5rem' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 700, color: colors.gold, margin: 0 }}>#{ pos}</p>
                  <p style={{ fontSize: '0.9rem', color: colors.charcoal, margin: 0 }}>Player {pos}</p>
                  <p style={{ fontSize: '0.85rem', color: colors.charcoal, opacity: 0.6, margin: 0 }}>{100 + pos * 50} points</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: colors.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Leaderboards populate once the server launches. Link your Minecraft account to compete!</p>
        </div>
      </main>
    </div>
  );
}
