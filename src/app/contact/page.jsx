'use client';

import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

export default function ContactPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />
      <main style={{ flex: 1, maxWidth: '900px', margin: '0 auto', width: '100%', padding: '3rem 1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
          Contact Us
        </h1>
        <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.9, lineHeight: 1.8, marginBottom: '3rem' }}>
          Have questions about Imperium? Join our Discord community for real-time support and direct access to the development team.
        </p>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
            💬 Discord
          </h2>
          <p style={{ color: colors.cream, opacity: 0.8, marginBottom: '1.5rem' }}>
            Join our community for real-time support, bug reports, feature requests, and direct access to the development team. All communication happens on Discord.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-block', backgroundColor: colors.gold, color: colors.charcoal, padding: '0.875rem 2rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 700, transition: 'all 200ms' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = `0 8px 20px ${colors.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
            Join Discord Server
          </a>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: colors.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
            Support Response Times
          </h2>
          <ul style={{ color: colors.cream, opacity: 0.9, fontSize: '1rem', lineHeight: 1.8, marginLeft: '1.5rem' }}>
            <li><strong>General Questions:</strong> 24-48 hours</li>
            <li><strong>Ban Appeals:</strong> 72 hours (review process)</li>
            <li><strong>Bug Reports:</strong> Critical bugs prioritized, standard fixes within 1 week</li>
            <li><strong>Feature Requests:</strong> Reviewed and responded to within 1 week</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  );
}
