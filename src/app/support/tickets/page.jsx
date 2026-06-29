'use client';

import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function TicketsPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '900px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
          Support & Appeals
        </h1>
        <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.9, marginBottom: '2rem', lineHeight: 1.8 }}>
          Before launch, support requests are handled directly on Discord. Ban appeals, account issues, and feature requests are reviewed by staff within 24 hours.
        </p>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '3rem 2rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
            📋 Support Types
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', textAlign: 'left' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>🚫 Ban Appeals</h3>
              <p style={{ color: colors.cream, opacity: 0.8, fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Dispute a ban with evidence. Reviewed within 72 hours by moderation staff.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>❓ Account Issues</h3>
              <p style={{ color: colors.cream, opacity: 0.8, fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Lost access, linking problems, or account recovery.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>💡 Feature Requests</h3>
              <p style={{ color: colors.cream, opacity: 0.8, fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Suggest new features or improvements to the game.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>🐛 Bug Reports</h3>
              <p style={{ color: colors.cream, opacity: 0.8, fontSize: '0.9rem', margin: 0, lineHeight: 1.6 }}>Report game bugs with detailed reproduction steps.</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginTop: 0, marginBottom: '1rem' }}>
            💬 Contact Support
          </h2>
          <p style={{ color: colors.cream, opacity: 0.85, marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            Join our Discord server and create a support ticket in the #support channel. Our staff responds to all tickets within 24 hours.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: colors.gold, color: colors.charcoal, padding: '0.875rem 2rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 700, transition: 'all 200ms' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = `0 10px 25px ${colors.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
            Join Discord Server
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
