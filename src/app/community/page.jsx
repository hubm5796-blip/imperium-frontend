'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function CommunityPage() {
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

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: isMobile ? '2rem' : '3rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>The IMPERIUM Community</h1>
          <p style={{ fontSize: isMobile ? '1rem' : '1.1rem', color: c.cream, opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
            Join thousands of players building an empire together. IMPERIUM is more than a server-it's a thriving community of grinders, strategists, and role-players.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(300px, 1fr))', gap: isMobile ? '1.5rem' : '2rem', marginBottom: '4rem' }}>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Active Players</h3>
            <p style={{ color: c.cream, opacity: 0.8 }}>Join a thriving community of competitive and cooperative players. Gangs, parties, and economic rivalries shape the server economy daily.</p>
          </div>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Discord Community</h3>
            <p style={{ color: c.cream, opacity: 0.8 }}>Connect with staff, fellow players, and get real-time updates. Trading posts, gang recruitment, and event announcements live on Discord.</p>
          </div>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Events & Competitions</h3>
            <p style={{ color: c.cream, opacity: 0.8 }}>Seasonal tournaments, gang wars, and limited-time events keep the server fresh. Compete for exclusive cosmetics, titles, and glory.</p>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '3rem', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem', textAlign: 'center' }}>Connect & Stay Updated</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Discord Server</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Join our official Discord for announcements, trading, and community events</p>
            </a>
            <a href="https://x.com/PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Twitter</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Follow for server updates, patch notes, and event announcements</p>
            </a>
            <a href="https://www.youtube.com/@PlayImperiumMC" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>YouTube</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Watch gameplay, tutorials, and server highlight compilations</p>
            </a>
            <a href="https://www.reddit.com/r/ImperiumMC/" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Reddit</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Join discussions, strategy guides, and community theories</p>
            </a>
            <a href="https://www.tiktok.com/@playimperium_mc" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>TikTok</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Quick tips, clips, and community highlights</p>
            </a>
            <a href="https://www.instagram.com/playimperium_mc/" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Instagram</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Screenshots, community builds, and updates</p>
            </a>
            <a href="https://www.twitch.tv/playimperiummc" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Twitch</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>Live streams, gameplay, and community events</p>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61591393622123" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center', textDecoration: 'none', transition: theme.transitions.normal, cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.borderColor = c.gold; e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = `${c.gold}33`; e.currentTarget.style.backgroundColor = c.charcoal; }}>
              
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Facebook</h3>
              <p style={{ color: c.cream, opacity: 0.7, fontSize: '0.9rem' }}>News, events, and community updates</p>
            </a>
          </div>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem' }}>Community Highlights</h2>
          <div style={{ display: 'grid', gap: '2rem' }}>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${c.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Gang Wars</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Organize your gang to control territory and compete for supremacy. Territory control grants bonuses and leaderboard prestige. Epic gang battles draw thousands of spectators.</p>
            </div>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${c.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Player Economy</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>The marketplace is player-driven. Rich players manipulate prices. Savvy merchants earn fortunes. Your economic decisions ripple through the entire server ecosystem.</p>
            </div>
            <div style={{ paddingBottom: '2rem', borderBottom: `1px solid ${c.gold}33` }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Story Branches</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Your role-play journey branches based on choices. Different paths unlock different cosmetics, titles, and endings. Community theories and shared lore deepen the experience.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: c.gold, marginBottom: '0.75rem' }}>Colosseum Events</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Legendary 1v1 fights streamed live. Spectators wager currency on outcomes. Winners earn glory, cosmetics, and server-wide recognition. The Colosseum is where empires clash.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
          <Link href="/login" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '1rem 2.5rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', minHeight: '44px', minWidth: isMobile ? '100%' : 'auto' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = `0 15px 40px ${c.gold}44`; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
            Join the Community (Free)
          </Link>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: 'transparent', color: c.gold, padding: '1rem 2.5rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: '44px', minWidth: isMobile ? '100%' : 'auto' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            Join Discord
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}


