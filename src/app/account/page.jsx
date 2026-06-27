'use client';
import Link from 'next/link';
const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917', green: '#4EA8DE' };
export default function Account() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: colors.cream }}>
            <img src="/logo.png" alt="IMPERIUM" style={{ height: '40px', width: 'auto' }} />
            <span style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, letterSpacing: '1px' }}>IMPERIUM</span>
          </Link>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
            <Link href="/dashboard" style={{ color: colors.cream, textDecoration: 'none' }}>Dashboard</Link>
            <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none' }}>Leaderboards</Link>
            <Link href="/cosmetics" style={{ color: colors.cream, textDecoration: 'none' }}>Cosmetics</Link>
          </div>
        </div>
      </nav>
      <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>Account Settings</h1>
        <p style={{ color: colors.cream, opacity: 0.7, marginBottom: '3rem' }}>Manage your profile and linked accounts</p>
        
        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginBottom: '1.5rem' }}>Profile Information</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem' }}>Username</label>
              <input disabled defaultValue="Gladiator" style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '8px', color: colors.cream, fontSize: '0.95rem', boxSizing: 'border-box', opacity: 0.7 }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: colors.gold, marginBottom: '0.5rem' }}>Email</label>
              <input disabled defaultValue="player@example.com" style={{ width: '100%', padding: '0.75rem 1rem', backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '8px', color: colors.cream, fontSize: '0.95rem', boxSizing: 'border-box', opacity: 0.7 }} />
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginBottom: '1.5rem' }}>Linked Accounts</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: colors.charcoal, borderRadius: '8px', border: `1px solid ${colors.gold}33` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: colors.cream, marginBottom: '0.25rem' }}>Minecraft Account</div>
                <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>GladiatorPlayer#12345</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: colors.green, fontSize: '0.875rem', fontWeight: 600 }}>
                ✓ Connected
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', backgroundColor: colors.charcoal, borderRadius: '8px', border: `1px solid ${colors.gold}33` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: colors.cream, marginBottom: '0.25rem' }}>Discord Account</div>
                <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Gladiator#5678</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: colors.green, fontSize: '0.875rem', fontWeight: 600 }}>
                ✓ Connected
              </div>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginBottom: '1.5rem' }}>Preferences</h2>
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: colors.cream }}>Public Profile</div>
                <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Allow others to view your stats</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: `1px solid ${colors.gold}33` }}>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 600, color: colors.cream }}>Email Notifications</div>
                <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Receive updates about events and achievements</div>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', cursor: 'pointer' }} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


