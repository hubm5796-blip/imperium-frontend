'use client';
import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function Account() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem', width: '100%' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>Account Settings</h1>
        <p style={{ color: c.cream, opacity: 0.7, marginBottom: '3rem' }}>Manage your profile and linked accounts</p>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1.5rem' }}>Profile Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: c.gold, marginBottom: '0.5rem' }}>Username</label>
              <input disabled defaultValue="Gladiator" style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, color: c.cream, fontSize: '0.95rem', boxSizing: 'border-box', opacity: 0.7 }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: c.gold, marginBottom: '0.5rem' }}>Email</label>
              <input disabled defaultValue="player@example.com" style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.md, color: c.cream, fontSize: '0.95rem', boxSizing: 'border-box', opacity: 0.7 }} />
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1.5rem' }}>Linked Accounts</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: c.background.secondary, borderRadius: theme.radius.md, border: `1px solid ${c.border}` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: c.cream, marginBottom: '0.25rem' }}>Minecraft Account</div>
                <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>GladiatorPlayer#12345</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: c.status.success, fontSize: '0.875rem', fontWeight: 600 }}>
                ✓ Connected
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: c.background.secondary, borderRadius: theme.radius.md, border: `1px solid ${c.border}` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: c.cream, marginBottom: '0.25rem' }}>Discord Account</div>
                <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Gladiator#5678</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: c.status.success, fontSize: '0.875rem', fontWeight: 600 }}>
                ✓ Connected
              </div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1.5rem' }}>Preferences</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: c.cream }}>Public Profile</div>
                <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Allow others to view your stats</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: `1px solid ${c.border}` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: c.cream }}>Email Notifications</div>
                <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Receive updates about events and achievements</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', cursor: 'pointer', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}


