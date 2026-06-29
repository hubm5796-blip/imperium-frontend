'use client';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917', green: '#4EA8DE' };
export default function Account() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', padding: '3rem 1.5rem', width: '100%' }}>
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

      <Footer />
    </div>
  );
}


