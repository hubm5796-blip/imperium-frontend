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
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, lineHeight: 1.8, marginBottom: '2rem' }}>
            Leaderboards will be live when Imperium launches. Track rankings by level, wealth, playtime, and more once the server goes live.
          </p>
          <div style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.7, padding: '1.5rem', backgroundColor: `${colors.gold}08`, borderRadius: '8px', border: `1px solid ${colors.gold}33` }}>
            <p style={{ margin: '0' }}>Server launches late 2026. Join Discord for updates.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
