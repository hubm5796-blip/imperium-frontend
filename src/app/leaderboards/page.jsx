'use client';

import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function LeaderboardsPage() {
  const mockPlayers = [
    { rank: 1, name: 'GoldMiner42', level: 25, wealth: '50.2M Denarii', playtime: '482 hours' },
    { rank: 2, name: 'ProGrinder', level: 20, wealth: '38.7M Denarii', playtime: '421 hours' },
    { rank: 3, name: 'PvPKing', level: 15, wealth: '31.5M Denarii', playtime: '356 hours' },
    { rank: 4, name: 'EconomyMaster', level: 15, wealth: '28.9M Denarii', playtime: '298 hours' },
    { rank: 5, name: 'Legionnaire_X', level: 10, wealth: '24.3M Denarii', playtime: '267 hours' },
  ];

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>Leaderboards</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.85, maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>See where you stand. Rankings by level, wealth, and playtime.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Total Players</div>
            <p style={{ fontSize: '2.2rem', fontWeight: 900, color: colors.cream }}>1,847</p>
          </div>
          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Top Wealth</div>
            <p style={{ fontSize: '2.2rem', fontWeight: 900, color: colors.cream }}>50.2M</p>
          </div>
          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Avg Level</div>
            <p style={{ fontSize: '2.2rem', fontWeight: 900, color: colors.cream }}>Level 12</p>
          </div>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2.5rem', overflowX: 'auto' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '1.5rem', letterSpacing: '0.3px' }}>Top Players</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid ' + colors.gold + '33' }}>
                <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700, fontSize: '0.9rem' }}>Rank</th>
                <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700, fontSize: '0.9rem' }}>Player</th>
                <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700, fontSize: '0.9rem' }}>Player Level</th>
                <th style={{ textAlign: 'right', padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700, fontSize: '0.9rem' }}>Wealth</th>
                <th style={{ textAlign: 'right', padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700, fontSize: '0.9rem' }}>Playtime</th>
              </tr>
            </thead>
            <tbody>
              {mockPlayers.map((player) => (
                <tr key={player.rank} style={{ borderBottom: '1px solid ' + colors.gold + '20' }}>
                  <td style={{ padding: '1rem 0.5rem', color: colors.gold, fontWeight: 700 }}>{player.rank}</td>
                  <td style={{ padding: '1rem 0.5rem', color: colors.cream }}>{player.name}</td>
                  <td style={{ padding: '1rem 0.5rem', color: colors.cream, opacity: 0.85 }}>Level {player.level}</td>
                  <td style={{ padding: '1rem 0.5rem', textAlign: 'right', color: colors.cream, opacity: 0.85 }}>{player.wealth}</td>
                  <td style={{ padding: '1rem 0.5rem', textAlign: 'right', color: colors.cream, opacity: 0.85 }}>{player.playtime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </div>
  );
}
