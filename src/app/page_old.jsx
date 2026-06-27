'use client';

import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917', red: '#cc3333' };

export default function LandingPage() {

  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: colors.cream }}>
            <img src="/logo.png" alt="IMPERIUM" style={{ height: '40px', width: 'auto' }} />
            <span style={{ fontSize: '1.125rem', fontWeight: 700, color: colors.gold, letterSpacing: '1px' }}>IMPERIUM</span>
          </Link>
          <div style={{ display: 'flex', gap: '2rem', fontSize: '0.875rem' }}>
            <a href="#features" style={{ color: colors.cream, textDecoration: 'none', cursor: 'pointer' }}>Features</a>
            <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none' }}>Leaderboards</Link>
            <Link href="/cosmetics" style={{ color: colors.cream, textDecoration: 'none' }}>Cosmetics</Link>
            <Link href="/login" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: 'linear-gradient(135deg, #1a1917 0%, #0f0e0c 100%)' }}>
        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center', maxWidth: '800px', padding: '1.5rem' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: 900, marginBottom: '1.5rem', color: colors.gold, lineHeight: 1.1, letterSpacing: '1px' }}>
            Rise Through the Ages
          </h1>
          <p style={{ fontSize: '1.125rem', marginBottom: '2rem', lineHeight: 1.6, color: colors.cream }}>
            Build your empire. Climb 25 ranks. Compete on leaderboards. Experience the ultimate prison server.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/login" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '0.75rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 700, cursor: 'pointer', border: 'none', fontSize: '1rem', transition: 'all 300ms' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(212, 165, 79, 0.3)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
              Start Your Journey
            </Link>
            <a href="#features" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '0.75rem 2rem', border: `2px solid ${colors.gold}`, borderRadius: '4px', textDecoration: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '1rem', transition: 'all 300ms' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ maxWidth: '1400px', margin: '0 auto', padding: '5rem 1.5rem' }}>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 900, textAlign: 'center', marginBottom: '1rem', color: colors.gold, letterSpacing: '1px' }}>CORE FEATURES</h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem', color: colors.cream, opacity: 0.8, maxWidth: '600px', margin: '0 auto 3rem' }}>
          Everything you need to build your empire and compete.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {[
            { title: '25 Ranks', desc: 'Progress from Rank I through Rank XXV with unique perks.' },
            { title: 'Economy System', desc: 'Mine, trade, and build wealth. Your choices matter.' },
            { title: 'Leaderboards', desc: 'Compete globally. See where you rank.' },
            { title: 'Cosmetics', desc: 'Earn exclusive cosmetics for achievements.' },
            { title: 'Secure Accounts', desc: 'Link Minecraft and Discord accounts.' },
            { title: 'Fair & Balanced', desc: 'No pay-to-win. Pure skill progression.' },
          ].map((f, i) => (
            <div key={i} style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '8px', padding: '1.5rem', cursor: 'pointer', transition: 'all 300ms' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; e.currentTarget.style.transform = 'translateY(-8px)'; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = `${colors.gold}08`; e.currentTarget.style.transform = 'none'; }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: colors.gold }}>{f.title}</h3>
              <p style={{ fontSize: '0.95rem', color: colors.cream, opacity: 0.8 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>


      {/* Stats */}
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          <div><div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold }}>25</div><div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7, marginTop: '0.5rem' }}>Ranks (I-XXV)</div></div>
          <div><div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold }}>1</div><div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7, marginTop: '0.5rem' }}>Era at Launch</div></div>
          <div><div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold }}>100+</div><div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7, marginTop: '0.5rem' }}>Cosmetics</div></div>
          <div><div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold }}>∞</div><div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7, marginTop: '0.5rem' }}>Possibilities</div></div>
        </div>
      </section>

      {/* Community */}
      <section style={{ backgroundColor: `${colors.gold}08`, borderTop: `1px solid ${colors.gold}33`, borderBottom: `1px solid ${colors.gold}33`, padding: '3rem 1.5rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, textAlign: 'center', color: colors.gold, marginBottom: '1rem', letterSpacing: '1px' }}>JOIN THE COMMUNITY</h2>
          <p style={{ textAlign: 'center', color: colors.cream, opacity: 0.7, marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
            Connect with players. Compete. Build your legacy.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
            <a href="#" style={{ border: `1px solid ${colors.gold}4d`, borderRadius: '8px', padding: '1rem', textDecoration: 'none', textAlign: 'center', cursor: 'pointer', transition: 'all 300ms', backgroundColor: 'transparent' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}4d`; e.currentTarget.style.backgroundColor = 'transparent'; }}>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '0.25rem' }}>Discord</div>
              <div style={{ fontSize: '0.75rem', color: colors.cream, opacity: 0.7 }}>Join</div>
            </a>
            <a href="#" style={{ border: `1px solid ${colors.gold}4d`, borderRadius: '8px', padding: '1rem', textDecoration: 'none', textAlign: 'center', cursor: 'pointer', transition: 'all 300ms', backgroundColor: 'transparent' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}4d`; e.currentTarget.style.backgroundColor = 'transparent'; }}>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '0.25rem' }}>YouTube</div>
              <div style={{ fontSize: '0.75rem', color: colors.cream, opacity: 0.7 }}>Watch</div>
            </a>
            <Link href="/leaderboards" style={{ border: `1px solid ${colors.gold}4d`, borderRadius: '8px', padding: '1rem', textDecoration: 'none', textAlign: 'center', transition: 'all 300ms', backgroundColor: 'transparent', color: colors.cream, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}4d`; e.currentTarget.style.backgroundColor = 'transparent'; }}>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '0.25rem' }}>Leaderboards</div>
              <div style={{ fontSize: '0.75rem', color: colors.cream, opacity: 0.7 }}>Rankings</div>
            </Link>
            <Link href="/blog" style={{ border: `1px solid ${colors.gold}4d`, borderRadius: '8px', padding: '1rem', textDecoration: 'none', textAlign: 'center', transition: 'all 300ms', backgroundColor: 'transparent', color: colors.cream, cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'center' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}4d`; e.currentTarget.style.backgroundColor = 'transparent'; }}>
              <div style={{ fontWeight: 700, color: colors.gold, marginBottom: '0.25rem' }}>Blog</div>
              <div style={{ fontSize: '0.75rem', color: colors.cream, opacity: 0.7 }}>Guides</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section style={{ position: 'relative', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.3), rgba(0,0,0,0.6))', zIndex: 10 }} />
        <img src="/banner.png" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 20, textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem', letterSpacing: '1px' }}>Ready to play?</h2>
          <p style={{ fontSize: '1rem', color: colors.cream, marginBottom: '1.5rem' }}>Launch is coming.</p>
          <Link href="/login" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '0.75rem 2rem', borderRadius: '4px', textDecoration: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '1rem', transition: 'all 300ms', display: 'inline-block', border: 'none' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(212, 165, 79, 0.3)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Sign In Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: colors.dark, borderTop: `1px solid ${colors.gold}33`, padding: '2rem 1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.25rem 0' }}>© 2026 IMPERIUM MC</p>
          <p style={{ margin: 0 }}>Coming soon to servers everywhere</p>
        </div>
      </footer>
    </div>
  );
}
