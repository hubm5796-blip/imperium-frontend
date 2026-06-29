'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function ContactPage() {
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
      <main style={{ flex: 1, maxWidth: '900px', margin: '0 auto', width: '100%', padding: isMobile ? '1.5rem 1rem' : '3rem 1.5rem' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
          Contact Us
        </h1>
        <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: c.cream, opacity: 0.9, lineHeight: 1.8, marginBottom: '3rem' }}>
          Have questions about Imperium? Join our Discord community for real-time support and direct access to the development team.
        </p>

        <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>
            💬 Discord
          </h2>
          <p style={{ color: c.cream, opacity: 0.8, marginBottom: '1.5rem', fontSize: isMobile ? '0.95rem' : '1rem' }}>
            Join our community for real-time support, bug reports, feature requests, and direct access to the development team. All communication happens on Discord.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: '44px', backgroundColor: c.gold, color: c.background.secondary, padding: isMobile ? '0.75rem 1rem' : '0.875rem 2rem', borderRadius: theme.radius.sm, textDecoration: 'none', fontWeight: 700, transition: `all ${theme.transitions.fast}`, fontSize: isMobile ? '0.9rem' : '1rem' }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = theme.shadows.gold; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
            Join Discord Server
          </a>
        </div>

        <div style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2.5rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>
            Support Response Times
          </h2>
          <ul style={{ color: c.cream, opacity: 0.9, fontSize: isMobile ? '0.95rem' : '1rem', lineHeight: 1.8, marginLeft: '1.5rem' }}>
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
