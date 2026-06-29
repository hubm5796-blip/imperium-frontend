'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

  if (loading) return <div style={{ backgroundColor: c.dark, minHeight: '100vh' }}></div>;
  if (!user) return <div style={{ backgroundColor: c.dark, minHeight: '100vh' }}></div>;

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>Welcome, {user.username}</h1>
        <p style={{ color: c.cream, opacity: 0.75, marginBottom: '3rem', fontSize: isMobile ? '0.95rem' : '1rem' }}>Your Imperium account dashboard</p>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: c.gold, marginBottom: '0.75rem', opacity: 0.8 }}>Account</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: c.cream, marginBottom: '0.5rem' }}>{user.username}</p>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7 }}>Discord ID: {user.discordId}</p>
          </div>

          <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Game Status</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: c.cream, marginBottom: '0.5rem' }}>{user.minecraftUsername || 'Not Linked'}</p>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7 }}>
              {user.minecraftUsername ? 'Minecraft account linked' : 'Link your Minecraft account'}
            </p>
          </div>

          <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Status</div>
            <p style={{ fontSize: '1.1rem', fontWeight: 700, color: c.cream, marginBottom: '0.5rem' }}>Active</p>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7 }}>All systems nominal</p>
          </div>
        </div>

        <div style={{ marginTop: '3rem', backgroundColor: c.charcoal, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.25rem' : '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1.5rem' }}>Game Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: c.gold, fontWeight: 600, marginBottom: '0.75rem', opacity: 0.8 }}>Rank</div>
              <p style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.cream }}>Not Started</p>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: c.gold, fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Playtime</div>
              <p style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.cream }}>0 hours</p>
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: c.gold, fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Wealth</div>
              <p style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.cream }}>0 Denarii</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
