'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ERAS } from '@/lib/gamedata';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function StoryPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    fetch('https://api.imperiummc.net/api/auth/user', { credentials: 'include' })
      .then(r => !r.ok ? Promise.reject() : r.json())
      .then(d => { setUser(d); setLoading(false); })
      .catch(() => { setAuthError(true); setLoading(false); });
  }, []);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (authError) return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }}>
      <p style={{ color: c.charcoal, fontSize: '1.1rem', fontWeight: 600 }}>You need to authenticate first</p>
      <a href="https://discord.com/api/oauth2/authorize?client_id=1520285608906330293&redirect_uri=https%3A%2F%2Fapi.imperiummc.net%2Fapi%2Fauth%2Fdiscord%2Fcallback&response_type=code&scope=identify%20guilds" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.75rem 1.5rem', borderRadius: '0.5rem', textDecoration: 'none', fontWeight: 600, minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        Login with Discord
      </a>
    </div>
  );

  if (loading || !user) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;

  const currentEra = Math.floor(user.rank / 3) % ERAS.length;

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.border}`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <Link href="/account/settings" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Settings</Link>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
        {isMobile ? (
          <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', borderBottom: `1px solid ${c.borderLight}`, paddingBottom: '1rem' }}>
            <button onClick={() => setNavOpen(!navOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: c.charcoal, minHeight: '44px', minWidth: '44px', padding: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>☰</button>
            {navOpen && (
              <div style={{ position: 'absolute', top: '44px', left: '0.5rem', right: '0.5rem', backgroundColor: c.white, border: `1px solid ${c.borderLight}`, borderRadius: '0.5rem', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '0', padding: '0.5rem' }}>
                <Link href="/player/dashboard" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Overview</Link>
                <Link href="/player/cosmetics" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Cosmetics</Link>
                <Link href="/player/story" onClick={() => setNavOpen(false)} style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Story</Link>
                <Link href="/player/tournaments" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Tournaments</Link>
                <Link href="/player/leaderboards" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Leaderboards</Link>
                <Link href="/player/guild" onClick={() => setNavOpen(false)} style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, padding: '0.75rem', minHeight: '44px', display: 'flex', alignItems: 'center' }}>Guild</Link>
              </div>
            )}
          </div>
        ) : (
          <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', gap: '2rem', borderBottom: `1px solid ${c.borderLight}`, paddingBottom: '1rem', overflowX: 'auto' }}>
            <Link href="/player/dashboard" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Overview</Link>
            <Link href="/player/cosmetics" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Cosmetics</Link>
            <Link href="/player/story" style={{ color: c.gold, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, borderBottom: `2px solid ${c.gold}`, paddingBottom: '0.5rem' }}>Story</Link>
            <Link href="/player/tournaments" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Tournaments</Link>
            <Link href="/player/leaderboards" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Leaderboards</Link>
            <Link href="/player/guild" style={{ color: c.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }}>Guild</Link>
          </div>
        )}
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 700, fontFamily: 'Georgia, serif', color: c.darkCharcoal, marginBottom: '0.5rem', marginTop: 0 }}>Your Story</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Progress through 8 historical eras. Your choices shape the future.</p>

        <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem', boxShadow: theme.shadows.md }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '2rem' }}>
            <div>
              <p style={{ color: c.charcoal, fontSize: '0.9rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Current Era</p>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, margin: '0 0 0.5rem 0' }}>{ERAS[currentEra].name}</h2>
              <p style={{ color: c.charcoal, fontSize: '0.85rem', margin: 0 }}>{ERAS[currentEra].year}</p>
            </div>
            <div>
              <p style={{ color: c.charcoal, fontSize: '0.9rem', fontWeight: 600, margin: '0 0 0.5rem 0' }}>Progress</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: c.charcoal, margin: 0 }}>{user.rank} / 25</p>
              <div style={{ backgroundColor: 'rgba(212, 165, 79, 0.1)', borderRadius: '0.25rem', height: '6px', marginTop: '0.5rem' }}>
                <div style={{ backgroundColor: c.gold, height: '100%', borderRadius: '0.25rem', width: `${(user.rank / 25) * 100}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '1.5rem', boxShadow: theme.shadows.md, textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Choices Made</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Story Completion</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0%</p>
          </div>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>Endings Unlocked</p>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: c.gold, margin: 0 }}>0</p>
          </div>
        </div>

        <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem', boxShadow: theme.shadows.md }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, marginBottom: '1.5rem', marginTop: 0 }}>Faction Status</h3>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            {['Imperial', 'Republican', 'Merchant', 'Underclass'].map((faction, idx) => (
              <div key={idx} style={{ backgroundColor: `${c.border}14`, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, padding: '1rem', textAlign: 'center' }}>
                <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.7, margin: '0 0 0.5rem 0' }}>{faction}</p>
                <p style={{ fontSize: '1rem', fontWeight: 600, color: c.charcoal, margin: 0 }}>Not Joined</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.darkCharcoal, marginBottom: '1.5rem', marginTop: 0 }}>Historical Timeline</h3>
          <div style={{ display: 'grid', gap: '1rem' }}>
            {ERAS.map((era, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: idx === currentEra ? `${c.border}20` : c.white,
                  border: `1px solid ${idx <= currentEra ? c.border : c.borderLight}`,
                  borderRadius: theme.radius.md,
                  padding: '1rem',
                  opacity: idx <= currentEra ? 1 : 0.5,
                  boxShadow: theme.shadows.sm,
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '1rem', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: c.charcoal, margin: '0 0 0.25rem 0' }}>
                      {idx < currentEra && '✓ '}
                      {idx === currentEra && '► '}
                      {idx > currentEra && '◯ '}
                      {era.name}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: c.charcoal, margin: 0 }}>{era.year}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.75rem', color: c.charcoal, opacity: 0.6, margin: 0 }}>Choices</p>
                    <p style={{ fontSize: '1rem', fontWeight: 600, color: c.gold, margin: 0 }}>0/3</p>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: c.charcoal, fontWeight: 500, margin: 0 }}>
                    {idx === currentEra ? 'Active' : idx < currentEra ? 'Completed' : 'Locked'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '2rem', backgroundColor: `${c.border}20`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1rem' : '1.5rem' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Story content and decision points unlock as you progress through each era. Your choices shape your faction alignment and story endings.</p>
        </div>
      </main>
    </div>
  );
}




