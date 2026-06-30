'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { theme } from '@/utils/theme';
import { useAuth } from '@/context/AuthContext';
import { RANKS, getRankInfo } from '@/lib/gamedata';

const c = theme.colors;

export default function PlayerDashboard() {
  const { user, loading, authError, logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [crateReward, setCrateReward] = useState(null);
  const [showCrateAnimation, setShowCrateAnimation] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const openCrate = () => {
    setShowCrateAnimation(true);
    setTimeout(() => {
      const rarities = ['Vulgaris', 'Infrequens', 'Rarus', 'Eximius', 'Singularis', 'Inusitatus', 'Divinus'];
      const names = ['Golden Chestplate', 'Diamond Pickaxe', 'Enchanted Helmet', 'Ancient Sword', 'Mystic Boots', 'Legendary Crown', 'Imperial Armor'];
      const rarity = rarities[Math.floor(Math.random() * rarities.length)];
      const name = names[Math.floor(Math.random() * names.length)];
      setCrateReward({ rarity, name });
      setShowCrateAnimation(false);
    }, 1500);
  };

  const closeCrateResult = () => {
    setCrateReward(null);
  };

  if (loading) return <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.cream }}>Loading...</p></div>;

  if (authError || !user) return (
    <div style={{ backgroundColor: c.dark, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: c.cream, fontSize: '1.1rem', fontWeight: 600 }}>You need to authenticate first</p>
      <a href="https://discord.com/api/oauth2/authorize?client_id=1520285608906330293&redirect_uri=https%3A%2F%2Fimperiummc.net%2Fapi%2Fauth%2Fdiscord-callback&response_type=code&scope=identify%20guilds" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Login with Discord
      </a>
    </div>
  );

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
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative' }}>
            <button type="button" onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.cream, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitAppearance: 'none', appearance: 'none' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '50px', left: '0', right: '0', backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.15)`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}>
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

        {/* Imperial Lottery (Crates) */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.gold, marginBottom: '1rem', marginTop: 0 }}>Imperial Lottery</h3>
          {crateReward ? (
            <div style={{ backgroundColor: c.charcoal, border: `2px solid ${c.gold}`, borderRadius: '1rem', padding: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: '1.2rem', fontWeight: 600, color: c.gold, margin: '0 0 1rem 0' }}>You received:</p>
              <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', borderRadius: '0.75rem', padding: '2rem', marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: '0 0 0.5rem 0' }}>{crateReward.name}</p>
                <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.8, margin: 0 }}>Rarity: {crateReward.rarity}</p>
              </div>
              <button onClick={closeCrateResult} style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', cursor: 'pointer', fontWeight: 600, minHeight: '44px', fontSize: '0.9rem' }}>
                Claim & Close
              </button>
            </div>
          ) : showCrateAnimation ? (
            <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '3rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '4rem', animation: 'spin 0.5s infinite linear', display: 'inline-block' }}>📦</div>
              <p style={{ color: c.cream, marginTop: '1rem', fontSize: '1rem', fontWeight: 600 }}>Opening crate...</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr 1fr', gap: '1rem' }}>
              <button onClick={() => openCrate()} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', minHeight: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📦</div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, margin: 0 }}>Common Crate</p>
                <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, margin: '0.25rem 0 0 0' }}>₳1</p>
              </button>
              <button onClick={() => openCrate()} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', minHeight: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎁</div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, margin: 0 }}>Rare Crate</p>
                <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, margin: '0.25rem 0 0 0' }}>₳5</p>
              </button>
              <button onClick={() => openCrate()} style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', cursor: 'pointer', textAlign: 'center', transition: 'transform 0.2s', minHeight: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👑</div>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.gold, margin: 0 }}>Legendary Crate</p>
                <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, margin: '0.25rem 0 0 0' }}>₳20</p>
              </button>
            </div>
          )}
          <style>{`
            @keyframes spin {
              from { transform: rotateZ(0deg); }
              to { transform: rotateZ(360deg); }
            }
          `}</style>
        </div>

        {/* Imperium Miners Management */}
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.gold, marginBottom: '1rem', marginTop: 0 }}>Imperium Miners</h3>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 2fr', gap: '1.5rem' }}>
            <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem', textAlign: 'center' }}>
              <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: '0 0 0.5rem 0', fontWeight: 600 }}>ACTIVE MINERS</p>
              <p style={{ fontSize: '2.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.imperiumMiners || 0}</p>
              <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: '0.5rem 0 0 0' }}>Passive Income</p>
            </div>
            <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1rem' }}>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {[1, 2].map((idx) => (
                  <div key={idx} style={{ backgroundColor: 'rgba(212, 165, 79, 0.08)', borderRadius: '0.5rem', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'background-color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(212, 165, 79, 0.15)'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(212, 165, 79, 0.08)'}>
                    <div>
                      <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.cream, margin: 0 }}>Miner #{idx}</p>
                      <p style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, margin: '0.25rem 0 0 0' }}>Earning ₫5,000/hour</p>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: c.gold, fontWeight: 600, margin: 0 }}>Active</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Cosmetics & Collegium */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>COSMETICS</p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.cosmetics?.rented || 0}</p>
                <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0 }}>Rented</p>
              </div>
              <div>
                <p style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: 0 }}>{user.cosmetics?.permanent || 0}</p>
                <p style={{ fontSize: '0.7rem', color: c.cream, opacity: 0.6, margin: 0 }}>Permanent</p>
              </div>
            </div>
            <button style={{ width: '100%', marginTop: '1rem', backgroundColor: 'rgba(212, 165, 79, 0.2)', color: c.gold, border: 'none', padding: '0.6rem', borderRadius: '0.4rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', minHeight: '44px' }}>
              Browse Cosmetics
            </button>
          </div>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '0.75rem', padding: '1.5rem' }}>
            <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, margin: 0, marginBottom: '0.5rem', fontWeight: 600 }}>COLLEGIUM</p>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: c.gold, margin: 0, marginBottom: '1rem' }}>{user.collegium || 'Not Joined'}</p>
            <button style={{ width: '100%', backgroundColor: 'rgba(212, 165, 79, 0.2)', color: c.gold, border: 'none', padding: '0.6rem', borderRadius: '0.4rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', minHeight: '44px' }}>
              Manage Collegium
            </button>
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
