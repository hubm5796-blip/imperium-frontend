'use client';

import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function LeaderboardsPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.5px' }}>Leaderboards</h1>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏱</div>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.9, lineHeight: 1.8, marginBottom: '2rem' }}>
            Leaderboards will be live when Imperium launches. Track rankings by rank, wealth, playtime, and more once the server goes live.
          </p>
          <div style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.85, padding: '2rem', backgroundColor: `${colors.gold}08`, borderRadius: '12px', border: `1px solid ${colors.gold}33`, marginBottom: '2rem' }}>
            <p style={{ margin: '0 0 1rem 0', fontSize: '1rem', fontWeight: 600 }}>👥 Track your rank, wealth, and competitive standing</p>
            <ul style={{ margin: '0 0 1.5rem 1.5rem', padding: 0, fontSize: '0.9rem', lineHeight: 1.7 }}>
              <li>Real-time rank progression (I→XXV)</li>
              <li>Wealth distribution & trading volume</li>
              <li>Cosmetics rarity rankings</li>
              <li>Faction standings & community stats</li>
            </ul>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: colors.gold, color: colors.charcoal, padding: '0.75rem 1.5rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 700, transition: 'all 200ms' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = `0 8px 20px ${colors.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
              Join Discord for Launch Updates
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
