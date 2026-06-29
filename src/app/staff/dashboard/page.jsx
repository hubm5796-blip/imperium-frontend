'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function StaffDashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('https://api.imperiummc.net/api/auth/user', { credentials: 'include' });
        if (!response.ok) {
          router.push('/login');
          return;
        }
        const data = await response.json();
        if (data.role !== 'staff' && data.role !== 'owner') {
          router.push('/player/dashboard');
        } else {
          setUser(data);
        }
      } catch (error) {
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  if (loading) return <div style={{ backgroundColor: c.cream, minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p style={{ color: c.charcoal }}>Loading...</p></div>;
  if (!user) return null;

  return (
    <div style={{ backgroundColor: c.cream, minHeight: '100vh', paddingBottom: '4rem' }}>
      <header style={{ backgroundColor: c.white, borderBottom: `1px solid ${c.border}`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: c.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: c.charcoal, fontWeight: 600 }}>Staff • {user.username}</span>
            <button onClick={() => { fetch('https://api.imperiummc.net/api/auth/logout', { method: 'POST', credentials: 'include' }); router.push('/'); }} style={{ color: c.charcoal, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 500, minHeight: '44px' }}>Logout</button>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '2rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.5rem' : '2rem', fontWeight: 700, color: c.burgundy, fontFamily: 'Georgia, serif', marginTop: 0, marginBottom: '0.5rem' }}>Staff Panel</h1>
        <p style={{ color: c.charcoal, fontSize: '1rem', marginBottom: '2rem' }}>Server management and moderation tools.</p>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '1.5rem', boxShadow: theme.shadows.md, minHeight: '44px' }}>
            <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Online Players</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: c.burgundy, margin: 0 }}>0</p>
            <p style={{ color: c.charcoal, fontSize: '0.85rem', margin: '0.5rem 0 0 0' }}>Server offline</p>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(139, 58, 80, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Registered Users</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: c.burgundy, margin: 0 }}>1</p>
            <p style={{ color: c.charcoal, fontSize: '0.85rem', margin: '0.5rem 0 0 0' }}>Demo account</p>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(139, 58, 80, 0.2)`, borderRadius: '1rem', padding: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <p style={{ color: c.charcoal, fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Server Status</p>
            <p style={{ fontSize: '2.5rem', fontWeight: 700, color: '#ef4444', margin: 0 }}>●</p>
            <p style={{ color: c.charcoal, fontSize: '0.85rem', margin: '0.5rem 0 0 0' }}>Offline</p>
          </div>
        </div>

        {/* Tools Section */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          <div style={{ backgroundColor: c.white, border: `1px solid rgba(139, 58, 80, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.burgundy, marginTop: 0, marginBottom: '1rem' }}>Player Management</h2>
            <p style={{ color: c.charcoal, fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.6 }}>Search, view, and manage player accounts. Promote staff, issue warnings, or ban players.</p>
            <button style={{ width: '100%', backgroundColor: c.burgundy, color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: 'all 200ms ease-out' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = c.teal}
              onMouseLeave={(e) => e.target.style.backgroundColor = c.burgundy}
            >
              Open Tool
            </button>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(139, 58, 80, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.burgundy, marginTop: 0, marginBottom: '1rem' }}>Moderation</h2>
            <p style={{ color: c.charcoal, fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.6 }}>Review reports, manage appeals, and monitor suspicious activity on the server.</p>
            <button style={{ width: '100%', backgroundColor: c.burgundy, color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: 'all 200ms ease-out' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = c.teal}
              onMouseLeave={(e) => e.target.style.backgroundColor = c.burgundy}
            >
              Open Tool
            </button>
          </div>

          <div style={{ backgroundColor: c.white, border: `1px solid rgba(139, 58, 80, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: c.burgundy, marginTop: 0, marginBottom: '1rem' }}>Server Commands</h2>
            <p style={{ color: c.charcoal, fontSize: '0.9rem', marginBottom: '1rem', lineHeight: 1.6 }}>Send commands to the server. Restart, reload, or broadcast messages to all players.</p>
            <button style={{ width: '100%', backgroundColor: c.burgundy, color: c.white, padding: '0.75rem 1.5rem', border: 'none', borderRadius: '0.5rem', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem', transition: 'all 200ms ease-out' }}
              onMouseEnter={(e) => e.target.style.backgroundColor = c.teal}
              onMouseLeave={(e) => e.target.style.backgroundColor = c.burgundy}
            >
              Open Tool
            </button>
          </div>
        </div>

        <div style={{ marginTop: '2rem', backgroundColor: 'rgba(212, 165, 79, 0.1)', border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '1.5rem' }}>
          <p style={{ color: c.charcoal, fontSize: '0.95rem', margin: 0, fontWeight: 500 }}>Staff tools are currently in development and will be available once the server launches. Comprehensive moderation, player management, and server administration features coming soon.</p>
        </div>
      </main>
    </div>
  );
}



