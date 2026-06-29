'use client';

import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function PrivacyPage() {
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

      <main style={{ flex: 1, maxWidth: '900px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '3rem 1.5rem' }}>
        <div style={{ marginBottom: '3rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: 'clamp(2rem, 6vw, 3rem)', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '0.5px' }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: '1.1rem', color: c.cream, opacity: 0.85, maxWidth: '800px', margin: '0 auto', lineHeight: 1.8 }}>
            No passwords. No emails. No sketchy data collection. Just you, your Minecraft empire, and Imperium.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              What We Collect
            </h2>
            <div style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <p>
                <strong style={{ color: c.gold }}>Discord ID:</strong> Your unique Discord identifier so we know who you are.
              </p>
              <p>
                <strong style={{ color: c.gold }}>Discord Username:</strong> Used for leaderboards and social features so other players can find you.
              </p>
              <p>
                <strong style={{ color: c.gold }}>Minecraft Username:</strong> Optional. Only collected if you link your account to sync your in-game progress and stats.
              </p>
            </div>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              What We Don't Collect
            </h2>
            <ul style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Passwords (Discord OAuth handles it)</li>
              <li>Email addresses</li>
              <li>Real names or personal information</li>
              <li>Tracking cookies or analytics</li>
              <li>IP addresses or location data</li>
              <li>Discord messages or server access</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              How We Use Your Data
            </h2>
            <div style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <p>
                <strong style={{ color: c.gold }}>Authentication</strong> - Login and session management via Discord OAuth.
              </p>
              <p>
                <strong style={{ color: c.gold }}>Leaderboards</strong> - Display your rank and stats (with your Minecraft username if linked).
              </p>
              <p>
                <strong style={{ color: c.gold }}>Account Settings</strong> - Let you manage your linked accounts and preferences.
              </p>
              <p>
                <strong style={{ color: c.gold }}>Discord Bot</strong> - Link your Minecraft account via bot commands. Used only for in-game sync.
              </p>
            </div>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              Discord OAuth
            </h2>
            <p style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8, marginBottom: '1rem' }}>
              We use Discord's official OAuth 2.0 system for authentication. This means:
            </p>
            <ul style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>You never give us your Discord password</li>
              <li>You can revoke access anytime in Discord settings</li>
              <li>Discord's privacy policy applies to their data</li>
              <li>We only request the "identify" scope (username + ID)</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              Data Deletion
            </h2>
            <p style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8 }}>
              Want to delete your Imperium account? No problem. You can request account deletion anytime in your settings, and we'll remove all your data within 30 days.
            </p>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1rem', letterSpacing: '0.3px' }}>
              Questions?
            </h2>
            <p style={{ color: c.cream, opacity: 0.8, lineHeight: 1.8 }}>
              Join our Discord server:{' '}
              <a
                href="https://discord.gg/9qdP3Uqx3q"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: c.gold, fontWeight: 700, textDecoration: 'none' }}
              >
                discord.gg/9qdP3Uqx3q
              </a>
            </p>
            <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.6, marginTop: '1rem' }}>
              Last updated: June 26, 2026
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

