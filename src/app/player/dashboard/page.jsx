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
        setUser({
          username: 'Centurion',
          rank: 15,
          denarius: 50000000,
          auctoritas: 2500,
          aureus: 15,
          civitas: 340,
          playtime: 120,
          faction: 'Imperial',
          prestige: 2,
          cosmetics: { rented: 3, permanent: 7 },
          imperiumMiners: 2,
          collegium: 'House Maximus',
          activeMines: [
            { name: 'Diamond Palace', blocks: 32500, maxBlocks: 50000, resetIn: '2h 45m' },
            { name: 'Volcanic Pits', blocks: 8000, maxBlocks: 60000, resetIn: '5h 12m' }
          ]
        });
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
      setAuthError(true);
    }
  };

  if (authError) return (
    <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: c.cream, fontSize: '1.1rem', fontWeight: 600 }}>You need to authenticate first</p>
      <a href="https://discord.com/api/oauth2/authorize?client_id=1520285608906330293&redirect_uri=https%3A%2F%2Fimperiummc.net%2Fapi%2Fauth%2Fdiscord-callback&response_type=code&scope=identify%20guilds" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Login with Discord
      </a>
    </div>
  );

  if (loading || !user) return <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.cream }}>Loading...</p></div>;

  const currentRank = getRankInfo(user.rank || 1);
  const progressPercent = ((user.rank || 0) / 25) * 100;

  return (
    <div style={{ backgroundColor: c.dark, minHeight: '100vh', paddingBottom: '4rem', color: c.cream }}>
      <header style={{ backgroundColor: c.charcoal, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.gold, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.cream, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500 }}>Logout</button>
          </div>
        </div>
        {isMobile ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem' }}>
            <button onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.cream, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '44px', left: '0.5rem', right: '0.5rem', backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.15)`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem' }}>
                <Link href="/player/dashboard" onClick={() => setNavOpen(false)} style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Overview</Link>
                <Link href="/player/cosmetics" onClick={() => setNavOpen(false)} style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Cosmetics</Link>
                <Link href="/player/story" onClick={() => setNavOpen(false)} style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Story</Link>
                <Link href="/player/tournaments" onClick={() => setNavOpen(false)} style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Colosseum</Link>
                <Link href="/player/leaderboards" onClick={() => setNavOpen(false)} style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Leaderboards</Link>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid rgba(212, 165, 79, 0.15)`, paddingBottom: '1rem', overflowX: 'auto' }}>
            <Link href="/player/dashboard" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem', whiteSpace: 'nowrap' }}>Overview</Link>
            <Link href="/player/cosmetics" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Cosmetics</Link>
            <Link href="/player/story" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Story</Link>
            <Link href="/player/tournaments" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Colosseum</Link>
            <Link href="/player/leaderboards" style={{ color: c.cream, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7, whiteSpace: 'nowrap' }}>Leaderboards</Link>
          </div>
        )}
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '1.5rem 1rem' : '2rem 1.5rem' }}>
        {/* Player Info & Rank Progress */}
        <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', marginBottom: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: '2rem', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: '0 0 0.5rem 0' }}>{user.username}</h2>
              <p style={{ color: c.cream, opacity: 0.8, margin: 0, fontSize: '0.9rem' }}>{user.faction || 'Unaligned'}</p>
              <p style={{ color: c.cream, opacity: 0.6, margin: '0.5rem 0 0 0', fontSize: '0.85rem' }}>Prestige {user.prestige || 0}</p>
            </div>
            <div>
              <div style={{ marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: c.cream, fontWeight: 600 }}>Rank {currentRank.roman}</span>
                  <span style={{ color: c.gold }}>{user.rank}/25</span>
                </div>
                <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', borderRadius: '0.25rem', height: '12px', overflow: 'hidden' }}>
                  <div style={{ backgroundColor: c.gold, height: '100%', width: `${progressPercent}%`, transition: 'width 0.3s' }}></div>
                </div>
                <p style={{ color: c.cream, opacity: 0.6, margin: '0.5rem 0 0 0', fontSize: '0.8rem' }}>Playtime: {user.playtime || 0}h</p>
              </div>
            </div>
          </div>
        </div>

        {/* Currencies */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0, marginBottom: '0.25rem' }}>DENARIUS</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, margin: 0 }}>₫ {(user.denarius || 0).toLocaleString()}</p>
          </div>
          <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0, marginBottom: '0.25rem' }}>AUCTORITAS</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.auctoritas || 0}</p>
          </div>
          <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0, marginBottom: '0.25rem' }}>AUREUS</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, margin: 0 }}>₳ {user.aureus || 0}</p>
          </div>
          <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0, marginBottom: '0.25rem' }}>CIVITAS</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.civitas || 0}</p>
          </div>
        </div>

        {/* Active Mines */}
        {user.activeMines && user.activeMines.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.gold, marginBottom: '1rem', marginTop: 0 }}>Active Mines</h3>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1rem' }}>
              {user.activeMines.map((mine, idx) => (
                <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem' }}>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, margin: '0 0 0.5rem 0' }}>{mine.name}</p>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: c.cream, opacity: 0.7, marginBottom: '0.25rem' }}>
                      <span>{mine.blocks} / {mine.maxBlocks}</span>
                      <span>{Math.round((mine.blocks / mine.maxBlocks) * 100)}%</span>
                    </div>
                    <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', borderRadius: '0.2rem', height: '8px', overflow: 'hidden' }}>
                      <div style={{ backgroundColor: c.gold, height: '100%', width: `${(mine.blocks / mine.maxBlocks) * 100}%` }}></div>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, margin: 0 }}>Resets in {mine.resetIn}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cosmetics & Imperium Miners */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>COSMETICS</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.cosmetics?.rented || 0}</p>
                <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0 }}>Rented</p>
              </div>
              <div>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.cosmetics?.permanent || 0}</p>
                <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0 }}>Permanent</p>
              </div>
            </div>
          </div>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>IMPERIUM MINERS</p>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.imperiumMiners || 0}</p>
            <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: '0.25rem 0 0 0' }}>Passive Generators</p>
          </div>
        </div>

        {/* Collegium & Story */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>COLLEGIUM</p>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: c.gold, margin: 0 }}>{user.collegium || 'Not Joined'}</p>
          </div>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>STORY PROGRESS</p>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: c.gold, margin: 0 }}>View in Story Tab</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '1rem' }}>
          <Link href="/player/cosmetics" style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', textDecoration: 'none', transition: 'transform 200ms', display: 'block' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✨</div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: c.gold, margin: 0, marginBottom: '0.25rem' }}>Cosmetics</h4>
            <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.7, margin: 0 }}>Manage your collection</p>
          </Link>
          <Link href="/player/story" style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', textDecoration: 'none', transition: 'transform 200ms', display: 'block' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>📖</div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: c.gold, margin: 0, marginBottom: '0.25rem' }}>Story</h4>
            <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.7, margin: 0 }}>Your journey</p>
          </Link>
          <Link href="/player/leaderboards" style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', textDecoration: 'none', transition: 'transform 200ms', display: 'block' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>👑</div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: c.gold, margin: 0, marginBottom: '0.25rem' }}>Leaderboards</h4>
            <p style={{ fontSize: '0.8rem', color: c.cream, opacity: 0.7, margin: 0 }}>See standings</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
