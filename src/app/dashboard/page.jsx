'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
      fetch('https://api.imperiummc.net/api/auth/me', { credentials: 'include' })
        .then(r => r.json())
        .then(d => {
          if (d.user) setUser(d.user);
          else router.push('/login');
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setUser({ username: 'Player', discordId: '123456789', minecraftUsername: null });
      setLoading(false);
    }
  }, [router]);

  if (loading) return <div style={{ backgroundColor: colors.dark, minHeight: '100vh' }}></div>;
  if (!user) return <div style={{ backgroundColor: colors.dark, minHeight: '100vh' }}></div>;

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>Welcome, {user.username}</h1>
        <p style={{ color: colors.cream, opacity: 0.75, marginBottom: '3rem' }}>Your Imperium account dashboard</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: colors.gold, marginBottom: '0.75rem', opacity: 0.8 }}>Account</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.cream, marginBottom: '0.5rem' }}>{user.username}</p>
            <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.7 }}>Discord ID: {user.discordId}</p>
          </div>

          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Game Status</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.cream, marginBottom: '0.5rem' }}>{user.minecraftUsername || 'Not Linked'}</p>
            <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.7 }}>
              {user.minecraftUsername ? 'Minecraft account linked' : 'Link your Minecraft account'}
            </p>
          </div>

          <div style={{ backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Status</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.cream, marginBottom: '0.5rem' }}>Active</p>
            <p style={{ fontSize: '0.85rem', color: colors.cream, opacity: 0.7 }}>All systems nominal</p>
          </div>
        </div>

        <div style={{ marginTop: '3rem', backgroundColor: colors.charcoal, border: '1px solid ' + colors.gold + '33', borderRadius: '12px', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginBottom: '1.5rem' }}>Game Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: colors.gold, fontWeight: 600, marginBottom: '0.75rem', opacity: 0.8 }}>Rank</div>
              <p style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.cream }}>Not Started</p>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: colors.gold, fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Playtime</div>
              <p style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.cream }}>0 hours</p>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: colors.gold, fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Wealth</div>
              <p style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.cream }}>0 Denarii</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
