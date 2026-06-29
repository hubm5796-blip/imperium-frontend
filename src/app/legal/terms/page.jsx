'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function Terms() {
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
        <h1 style={{ fontSize: isMobile ? '1.75rem' : '2.5rem', fontWeight: 900, color: c.gold, marginTop: 0, marginBottom: '1rem', fontFamily: 'Georgia, serif' }}>Terms of Service</h1>
        <p style={{ color: c.cream, opacity: 0.8, marginBottom: '2rem', fontSize: isMobile ? '0.95rem' : '1rem' }}>Last updated: June 28, 2026. These terms apply to Imperium (imperiummc.net) and the Imperium Minecraft server.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>1. Account Ownership & Linking</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Your Imperium account is linked to your Discord account via OAuth2. You own your account, but you are responsible for maintaining access to both your Discord and linked Minecraft account. If you lose access to Discord, you can unlink and relink accounts in-game.
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>Do not share your Discord login credentials</li>
              <li>Enable two-factor authentication on Discord for account security</li>
              <li>Account recovery requires identity verification</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>2. Cosmetics & Progression Permanence</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <strong>Cosmetics earned in Imperium are permanently yours.</strong> When you prestige (reset rank), all cosmetics you own stay equipped and remain accessible. Cosmetics accumulate across all 8 historical eras (P0-P7). This is a core mechanic and will not change.
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>Cosmetics cannot be traded, sold, or transferred to other accounts</li>
              <li>Cosmetics carry forward through prestige resets forever</li>
              <li>Cosmetics earned in one era remain in subsequent eras</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>3. Economy & Player-Driven Marketplace</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Imperium's economy is player-driven. Prices are set by players, not admins. We do not control or fix marketplace prices. Supply and demand determine value.
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Zero pay-to-win:</strong> Real money purchases cosmetics only, never gameplay advantages</li>
              <li>Mining payouts scale with rank; private mines earn the same rate as public mines</li>
              <li>Economic inflation is monitored; major changes are voted on by Discord community</li>
              <li>We reserve the right to adjust economy variables to maintain server health</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>4. Story Choices & Consequences</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Your story choices (at ranks 5, 10, 15, 20, 25) are permanent and account-linked. Choosing the Imperial faction locks the Republican faction for that prestige cycle. Choosing Republican locks Imperial. These choices affect cosmetics, story endings, and NPC availability.
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>Story is optional; pure grinders can ignore narrative entirely</li>
              <li>Story players earn +20% bonus money</li>
              <li>Choices cannot be reversed within a prestige cycle</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>5. Anti-Cheat & Bans</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Imperium uses a three-layer anti-cheat system: signature verification, prevention rules, and ML-based anomaly detection. Ban appeals are reviewed by staff within 72 hours.
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li><strong>Temporary ban:</strong> 24-72 hours for suspicious activity (false positives reviewed)</li>
              <li><strong>Permanent ban:</strong> Confirmed cheating via exploit, modified client, or griefing</li>
              <li>Replay system records all flagged activity for appeals review</li>
              <li>Ban appeals: contact staff in Discord with evidence</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>6. User-Generated Content & Behavior</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              By playing Imperium, you agree that:
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>No hate speech, slurs, or harassment directed at other players</li>
              <li>No exploiting game mechanics (economy duping, out-of-map glitches)</li>
              <li>No spamming, advertising, or recruiting for other servers in chat</li>
              <li>We reserve the right to mute, kick, or ban for violations</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>7. Availability & Server Changes</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Imperium is provided on an "as is" basis. We do not guarantee 100% uptime. Maintenance windows are announced on Discord. We reserve the right to:
            </p>
            <ul style={{ color: c.cream, opacity: 0.85, lineHeight: 1.8, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              <li>Add, remove, or modify features based on community feedback</li>
              <li>Roll back servers in case of data corruption (rare)</li>
              <li>Adjust economy balancing to maintain server health</li>
              <li>Close the server at any time</li>
            </ul>
          </section>

          <section style={{ backgroundColor: c.background.secondary, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>8. Limitation of Liability</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              We are not liable for lost time, lost progress due to server crashes, or economic loss from player trading. Imperium is a game; play at your own risk.
            </p>
          </section>

          <section style={{ backgroundColor: c.border, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem 1rem' : '2rem' }}>
            <h2 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: 700, color: c.gold, marginTop: 0 }}>Questions?</h2>
            <p style={{ color: c.cream, opacity: 0.85, lineHeight: 1.7, fontSize: isMobile ? '0.95rem' : '1rem' }}>
              Join our Discord community. Staff respond to questions within 24 hours: <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: c.gold, textDecoration: 'none', fontWeight: 600 }}>discord.gg/9qdP3Uqx3q</a>
            </p>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
}



