'use client';
import Link from 'next/link';
import { colors } from '@/lib/gamedata';

export default function Terms() {
  return (
    <div style={{ backgroundColor: colors.cream, minHeight: '100vh' }}>
      <header style={{ backgroundColor: colors.white, borderBottom: `1px solid rgba(212, 165, 79, 0.2)`, padding: '1.5rem', position: 'sticky', top: 0, zIndex: 30 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ color: colors.darkCharcoal, textDecoration: 'none', fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Georgia, serif' }}>Imperium</Link>
          <Link href="/" style={{ color: colors.charcoal, textDecoration: 'none', fontSize: '0.9rem', fontWeight: 500 }}>Home</Link>
        </div>
      </header>

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700, color: colors.darkCharcoal, fontFamily: 'Georgia, serif', marginTop: 0 }}>Terms of Service</h1>

        <div style={{ backgroundColor: colors.white, border: `1px solid rgba(212, 165, 79, 0.2)`, borderRadius: '1rem', padding: '2rem', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', lineHeight: 1.8 }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>1. Agreement to Terms</h2>
          <p style={{ color: colors.charcoal }}>By accessing and playing Imperium MC, you accept and agree to be bound by the terms and provision of this agreement.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>2. User Accounts</h2>
          <p style={{ color: colors.charcoal }}>You are responsible for maintaining the confidentiality of your account information and password.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>3. User Conduct</h2>
          <p style={{ color: colors.charcoal }}>You agree not to engage in any conduct that restricts or inhibits anyone's use or enjoyment of Imperium MC.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>4. Termination</h2>
          <p style={{ color: colors.charcoal }}>We may terminate your account at any time in our sole discretion.</p>

          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: colors.darkCharcoal, marginTop: '1.5rem' }}>5. Disclaimer</h2>
          <p style={{ color: colors.charcoal }}>Imperium MC is provided on an "as is" basis without warranties of any kind.</p>

          <p style={{ color: colors.charcoal, marginTop: '2rem', fontSize: '0.9rem', borderTop: `1px solid rgba(212, 165, 79, 0.2)`, paddingTop: '1.5rem' }}>Last updated: June 2026</p>
        </div>
      </main>
    </div>
  );
}


