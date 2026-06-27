'use client';

import Link from 'next/link';

const colors = { gold: '#d4a54f', dark: '#0f0e0c', cream: '#f5f1e8', charcoal: '#1a1917' };

const NavBar = () => (
  <nav style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: colors.dark, borderBottom: `1px solid ${colors.gold}33`, padding: '1rem 1.5rem' }}>
    <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
        <img src="/logo.png" alt="Imperium MC" style={{ height: '40px', width: 'auto' }} />
        <span style={{ fontSize: '1rem', fontWeight: 700, color: colors.cream, letterSpacing: '0.5px' }}>Imperium MC</span>
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem' }}>
        <Link href="/features" style={{ color: colors.cream, textDecoration: 'none' }}>Features</Link>
        <Link href="/why" style={{ color: colors.cream, textDecoration: 'none' }}>Why Imperium</Link>
        <Link href="/roadmap" style={{ color: colors.cream, textDecoration: 'none' }}>Roadmap</Link>
        <Link href="/faq" style={{ color: colors.cream, textDecoration: 'none' }}>FAQ</Link>
        <Link href="/community" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Community</Link>
        <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none' }}>Shop</a>
        <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
        <Link href="/login" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
      </div>
    </div>
  </nav>
);

export default function CommunityPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      <NavBar />

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem' }}>The IMPERIUM Community</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
            Join thousands of players building an empire together. IMPERIUM is more than a server-it's a thriving community of grinders, strategists, and role-players.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Active Players</h3>
            <p style={{ color: colors.cream, opacity: 0.8 }}>Join a thriving community of competitive and cooperative players. Gangs, parties, and economic rivalries shape the server economy daily.</p>
          </div>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Discord Community</h3>
            <p style={{ color: colors.cream, opacity: 0.8 }}>Connect with staff, fellow players, and get real-time updates. Trading posts, gang recruitment, and event announcements live on Discord.</p>
          </div>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Events & Competitions</h3>
            <p style={{ color: colors.cream, opacity: 0.8 }}>Seasonal tournaments, gang wars, and limited-time events keep the server fresh. Compete for exclusive cosmetics, titles, and glory.</p>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '3rem', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem', textAlign: 'center' }}>Connect & Stay Updated</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Discord Server</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Join our official Discord for announcements, trading, and community events</p>
            </a>
            <a href="https://x.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Twitter</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Follow for server updates, patch notes, and event announcements</p>
            </a>
            <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>YouTube</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Watch gameplay, tutorials, and server highlight compilations</p>
            </a>
            <a href="https://www.reddit.com/r/ImperiumMC/" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Reddit</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Join discussions, strategy guides, and community theories</p>
            </a>
            <a href="https://www.tiktok.com/@playimperium_mc" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>TikTok</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Quick tips, clips, and community highlights</p>
            </a>
            <a href="https://www.instagram.com/playimperium_mc/" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Instagram</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Screenshots, community builds, and updates</p>
            </a>
            <a href="https://www.twitch.tv/playimperiummc" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Twitch</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>Live streams, gameplay, and community events</p>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61591393622123" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: 'all 300ms', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = colors.gold; e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${colors.gold}33`; e.currentTarget.style.backgroundColor = colors.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Facebook</h3>
              <p style={{ color: colors.cream, opacity: 0.7, fontSize: '0.9rem' }}>News, events, and community updates</p>
            </a>
          </div>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem' }}>Community Highlights</h2>
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${colors.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Gang Wars</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Organize your gang to control territory and compete for supremacy. Territory control grants bonuses and leaderboard prestige. Epic gang battles draw thousands of spectators.</p>
            </div>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${colors.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Player Economy</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>The marketplace is player-driven. Rich players manipulate prices. Savvy merchants earn fortunes. Your economic decisions ripple through the entire server ecosystem.</p>
            </div>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${colors.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Story Branches</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Your role-play journey branches based on choices. Different paths unlock different cosmetics, titles, and endings. Community theories and shared lore deepen the experience.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: colors.gold, marginBottom: '0.75rem' }}>Colosseum Events</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Legendary 1v1 fights streamed live. Spectators wager currency on outcomes. Winners earn glory, cosmetics, and server-wide recognition. The Colosseum is where empires clash.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link href="/login" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '1rem 2.5rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', display: 'inline-block', border: 'none', cursor: 'pointer', marginRight: '1rem' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 15px 40px ${colors.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Join the Community (Free)
          </Link>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '1rem 2.5rem', border: `2px solid ${colors.gold}`, borderRadius: '6px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', display: 'inline-block', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            Join Discord
          </a>
        </div>
      </main>

      <footer style={{ backgroundColor: colors.dark, borderTop: `1px solid ${colors.gold}33`, padding: '2rem 1.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 Imperium MC</p>
          <p style={{ margin: 0, fontSize: '0.75rem' }}>Community-First • Player-Driven Economy • Epic Story-Driven Gameplay</p>
        </div>
      </footer>
    </div>
  );
}


