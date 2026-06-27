'use client';
import Link from 'next/link';
import { colors } from '@/lib/gamedata';

export default function Privacy() {
  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <Link href="/" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Home</Link>
        </div>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: colors.darkCharcoal, fontFamily: 'Georgia, serif', marginTop: 0 }}>Privacy Policy</h1>

        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', lineHeight: 1.8 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>1. Information We Collect</h2>
          <p style={{ color: colors.charcoal }}>We collect information you provide when creating an account: email, username, and in-game profile data.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>2. How We Use Information</h2>
          <p style={{ color: colors.charcoal }}>We use collected information to operate the service, communicate with you, and improve our services.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>3. Data Security</h2>
          <p style={{ color: colors.charcoal }}>We implement security measures to protect your personal information.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>4. Third-Party Links</h2>
          <p style={{ color: colors.charcoal }}>We are not responsible for the privacy practices of external websites.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>5. Changes to This Policy</h2>
          <p style={{ color: colors.charcoal }}>We reserve the right to modify this privacy policy at any time.</p>

          <p style={{ color: colors.charcoal, marginTop: '2rem', fontSize: '0.9rem', borderTop: `1px solid rgba(212, 165, 79, 0.2)`, paddingTop: '1.5rem' }}>Last updated: June 2026</p>
        </div>
      </main>
    </div>
  );
}


