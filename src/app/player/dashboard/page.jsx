'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { colors, RANKS, getRankInfo } from '@/lib/gamedata';

export default function PlayerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch('https://api.imperiummc.net/api/auth/me', { credentials: 'include' });
      if (!response.ok) { router.push('/login'); return; }
      const data = await response.json();
      setUser(data);
    } catch (error) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div style={{ backgroundColor: colors.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: colors.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  const currentRank = getRankInfo(user.player?.rank || 1);
  const nextRank = getRankInfo(Math.min((user.player?.rank || 1) + 1, 10));

  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: colors.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem', marginBottom: '3rem' }}>
          <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>{user.username}</h2>
            <div style={{ display: 'grid', gap: '1rem', fontSize: '0.9rem' }}>
              <div>
                <p style={{ color: colors.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Current Rank</p>
                <p style={{ color: colors.gold, fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{currentRank.name}</p>
                <p style={{ color: colors.charcoal, fontSize: '0.8rem', margin: '0.25rem 0 0 0' }}>{currentRank.roman}</p>
              </div>
              <div style={{ paddingTop: '1rem', borderTop: `1px solid rgba(212, 165, 79, 0.2)` }}>
                <p style={{ color: colors.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Account</p>
                <p style={{ color: colors.charcoal, fontSize: '0.85rem', margin: 0 }}>Email: {user.email}</p>
              </div>
              <div>
                <p style={{ color: colors.charcoal, fontWeight: 600, margin: '1rem 0 0.5rem 0' }}>Linked Accounts</p>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <Link href="/account/link-minecraft" style={{ color: colors.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, display: 'block' }}>{user.player?.minecraftUsername ? '✓ Minecraft' : '◯ Link Minecraft'}</Link>
                  <Link href="/account/link-discord" style={{ color: colors.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, display: 'block' }}>{user.user?.discordId ? '✓ Discord' : '◯ Link Discord'}</Link>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
            {[
              { href: '/leaderboards', icon: '◇', title: 'Leaderboards', desc: 'View rankings' },
              { href: '/player/cosmetics', icon: '▪', title: 'Cosmetics', desc: 'Your items' },
              { href: '/player/story', icon: '▬', title: 'Story', desc: 'Your journey' },
              { href: '/marketplace', icon: '▲', title: 'Marketplace', desc: 'Coming soon' },
            ].map((item, idx) => (
              <Link key={idx} href={item.href} style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: colors.darkCharcoal, margin: 0 }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: colors.charcoal, margin: '0.25rem 0 0 0' }}>{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <p style={{ color: colors.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Imperium is coming soon. Link your Minecraft account to prepare for launch.</p>
        </div>
      </main>
    </div>
  );
}


