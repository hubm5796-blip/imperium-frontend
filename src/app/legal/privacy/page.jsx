'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function Privacy() {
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

      <main style={{ flex: 1, maxWidth: '1000px', margin: '0 auto', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem', width: '100%' }}>
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Privacy Policy</h1>
        <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2rem', fontSize: isMobile ? '0.95rem' : '1rem' }}>Last updated: June 28, 2026. Imperium respects your privacy. This policy is simple: we collect minimal data and we're transparent about it.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>What Data We Collect</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              We only store data necessary to run the server:
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Discord ID:</strong> From Discord OAuth login (used to identify you)</li>
              <li><strong>Minecraft Username:</strong> Linked by you in-game or on dashboard</li>
              <li><strong>In-game data:</strong> Rank, cosmetics owned, story choices, economy wealth</li>
              <li><strong>NO email collection:</strong> We don't store your email address</li>
              <li><strong>NO cookies:</strong> We use session tokens (HttpOnly, Secure)</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>How We Use Your Data</h2>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>To authenticate you via Discord OAuth2</li>
              <li>To store your game progress (rank, wealth, cosmetics)</li>
              <li>To display leaderboards (rank, username, cosmetics publicly)</li>
              <li>To enforce anti-cheat (track suspicious activity, flag replays)</li>
              <li>To respond to support tickets and ban appeals</li>
            </ul>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <strong>We do NOT:</strong> Sell data, track you across websites, run ads, or share data with third parties.
            </p>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Data Storage & Security</h2>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Where:</strong> Hosted on Cloudflare (edge network, encrypted transit)</li>
              <li><strong>Authentication:</strong> Discord OAuth2 + Ed25519 signature verification</li>
              <li><strong>Sessions:</strong> HttpOnly, Secure cookies (immune to XSS, CSRF)</li>
              <li><strong>Replay system:</strong> Anti-cheat records flagged activity (30-day retention)</li>
              <li><strong>Backups:</strong> Daily encrypted backups; only admins can access</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Public vs Private Data</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <strong>Public (visible on leaderboards):</strong> Minecraft username, rank, cosmetics owned, wealth (if you opt-in to public profile)
            </p>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <strong>Private (only you see):</strong> Discord ID, story choices, ban/suspension history, anti-cheat flags
            </p>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              You can opt-out of public profile in account settings anytime.
            </p>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Your Rights</h2>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Access:</strong> View all your data in account settings</li>
              <li><strong>Delete:</strong> Request account deletion (clears rank, cosmetics, data)</li>
              <li><strong>Export:</strong> Download your cosmetics list and leaderboard stats</li>
              <li><strong>Opt-out:</strong> Make your profile private anytime</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Third-Party Services</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Imperium uses:
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Discord OAuth:</strong> For authentication (Discord's privacy policy applies)</li>
              <li><strong>Cloudflare:</strong> For hosting and DDoS protection (Cloudflare's privacy policy applies)</li>
              <li><strong>No tracking pixels, no analytics, no ads</strong></li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Data Breach Response</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              In the unlikely event of a data breach, we will:
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>Notify all affected players within 24 hours via Discord</li>
              <li>Provide free account security review</li>
              <li>Issue new session tokens for all users</li>
              <li>Publish a full transparency report</li>
            </ul>
          </section>

          <section style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Questions?</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Privacy questions? Join Discord: <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>discord.gg/9qdP3Uqx3q</a>
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}



