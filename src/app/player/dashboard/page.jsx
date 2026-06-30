'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { theme } from '@/utils/theme';
import { RANKS, getRankInfo } from '@/lib/gamedata';

const c = theme.colors;

export default function PlayerDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const fetchUser = async () => {
    try {
      if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
        const response = await fetch('https://api.imperiummc.net/api/auth/me', { credentials: 'include' });
        if (!response.ok) {
          setLoading(false);
          setAuthError(true);
          return;
        }
        const data = await response.json();
        const userData = data.user || data;
        const playerData = data.player || {};
        setUser({ ...userData, ...playerData });
        setLoading(false);
      } else {
        setUser({ username: 'Player', discordId: '123456789', rank: 5, balance: 1500000, playtime: 45, minecraftUsername: 'PlayerName' });
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      setAuthError(true);
    }
  };

  if (authError) return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: c.charcoal, fontSize: '1.1rem', fontWeight: 600 }}>You need to authenticate first</p>
      <a href="https://discord.com/api/oauth2/authorize?client_id=1520285608906330293&redirect_uri=https%3A%2F%2Fapi.imperiummc.net%2Fapi%2Fauth%2Fdiscord%2Fcallback&response_type=code&scope=identify%20guilds" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Login with Discord
      </a>
    </div>
  );

  if (loading || !user) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;

  const currentRank = getRankInfo(user.rank || 1);
  const nextRank = getRankInfo(Math.min((user.rank || 1) + 1, 10));

  const stats = {
    rank: user.rank || 0,
    denarii: user.balance || 0,
    playtime: user.playtime || 0,
    faction: user.faction || 'None',
    cosmeticsOwned: user.cosmeticsCount || 0,
    prestiges: user.prestiges || 0,
    wins: user.pvpWins || 0,
    losses: user.pvpLosses || 0,
    challenges: user.completedChallenges || 0,
    questsCompleted: user.questsCompleted || 0,
  };

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
        {isMobile ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
            <button onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.charcoal, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '44px', left: '0.5rem', right: '0.5rem', backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.15)`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem' }}>
                <Link href="/player/dashboard" onClick={() => setNavOpen(false)} style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Overview</Link>
                <Link href="/player/cosmetics" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Cosmetics</Link>
                <Link href="/player/story" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Story</Link>
                <Link href="/player/tournaments" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Tournaments</Link>
                <Link href="/player/leaderboards" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Leaderboards</Link>
                <Link href="/player/guild" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Guild</Link>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem', overflowX: 'auto' }}>
            <Link href="/player/dashboard" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem', whiteSpace: 'nowrap' }}>Overview</Link>
            <Link href="/player/cosmetics" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Cosmetics</Link>
            <Link href="/player/story" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Story</Link>
            <Link href="/player/tournaments" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Tournaments</Link>
            <Link href="/player/leaderboards" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Leaderboards</Link>
            <Link href="/player/guild" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Guild</Link>
          </div>
        )}
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '1.5rem 1rem' : '2rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: c.darkCharcoal, marginTop: 0, marginBottom: '1rem' }}>{user.username || 'Player'}</h2>
            <div style={{ display: 'grid', gap: '1.5rem', fontSize: '0.9rem' }}>
              <div>
                <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Current Rank</p>
                <p style={{ color: c.gold, fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>{currentRank.name}</p>
                <p style={{ color: c.charcoal, fontSize: '0.8rem', margin: '0.25rem 0 0 0' }}>{currentRank.roman}</p>
              </div>
              <div>
                <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Faction</p>
                <p style={{ color: c.gold, fontSize: '1rem', fontWeight: 600, margin: 0 }}>{stats.faction}</p>
              </div>
              <div>
                <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Prestiged</p>
                <p style={{ color: c.gold, fontSize: '1.1rem', fontWeight: 600, margin: 0 }}>{stats.prestiges} times</p>
              </div>
              <div style={{ paddingTop: '1rem', borderTop: `1px solid rgba(212, 165, 79, 0.2)` }}>
                <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.5rem' }}>Linked Accounts</p>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  <Link href="/account/link-minecraft" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, display: 'block' }}>{user.minecraftUsername ? '✓ Minecraft' : '◯ Link Minecraft'}</Link>
                  <Link href="/account/link-discord" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, display: 'block' }}>{user.discordId ? '✓ Discord' : '◯ Link Discord'}</Link>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {[
              { label: 'Denarii', value: stats.denarii.toLocaleString(), color: c.gold },
              { label: 'Playtime', value: `${stats.playtime}h`, color: c.gold },
              { label: 'Cosmetics', value: stats.cosmeticsOwned, color: c.gold },
              { label: 'PvP Wins', value: stats.wins, color: c.gold },
              { label: 'PvP Losses', value: stats.losses, color: c.gold },
              { label: 'Challenges', value: stats.challenges, color: c.gold },
            ].map((stat, idx) => (
              <div key={idx} style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', color: c.charcoal, margin: 0, marginBottom: '0.25rem', opacity: 0.7 }}>{stat.label}</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: stat.color, margin: 0 }}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <Link href="/player/cosmetics" style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>✨</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, margin: 0, marginBottom: '0.25rem' }}>Cosmetics</h3>
            <p style={{ fontSize: '0.85rem', color: c.charcoal, margin: 0 }}>View your collection</p>
          </Link>
          <Link href="/player/story" style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📖</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, margin: 0, marginBottom: '0.25rem' }}>Story</h3>
            <p style={{ fontSize: '0.85rem', color: c.charcoal, margin: 0 }}>Your journey</p>
          </Link>
          <Link href="/player/tournaments" style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🏆</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, margin: 0, marginBottom: '0.25rem' }}>Tournaments</h3>
            <p style={{ fontSize: '0.85rem', color: c.charcoal, margin: 0 }}>Compete</p>
          </Link>
          <Link href="/player/leaderboards" style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>📊</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, margin: 0, marginBottom: '0.25rem' }}>Leaderboards</h3>
            <p style={{ fontSize: '0.85rem', color: c.charcoal, margin: 0 }}>Rankings</p>
          </Link>
          <Link href="/player/guild" style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', textDecoration: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 200ms' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🏰</div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, margin: 0, marginBottom: '0.25rem' }}>Guild</h3>
            <p style={{ fontSize: '0.85rem', color: c.charcoal, margin: 0 }}>Your empire</p>
          </Link>
        </div>

        <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Link your Minecraft account to see live stats from the server. All data syncs when you join Imperium at launch.</p>
        </div>
      </main>
    </div>
  );
}




