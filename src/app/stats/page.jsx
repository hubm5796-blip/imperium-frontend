'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function StatsPage() {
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
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '1rem' }}>Progression & Statistics</h1>
          <p style={{ fontSize: '1.1rem', color: c.cream, opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
            Understand how progression works in IMPERIUM. From slave to emperor, every rank unlocks new opportunities.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>25</div>
            <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Ranks (I-XXV)</div>
          </div>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>100+</div>
            <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Enchantments</div>
          </div>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>∞</div>
            <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>Prestige Levels</div>
          </div>
          <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: c.gold, marginBottom: '0.5rem' }}>0%</div>
            <div style={{ fontSize: '0.875rem', color: c.cream, opacity: 0.7 }}>P2W</div>
          </div>
        </div>

        <div style={{ backgroundColor: `${c.gold}08`, border: `1px solid ${c.border}`, borderRadius: theme.radius.lg, padding: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem' }}>The 25-Rank System</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Ranks I-V: The Slave</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Your journey begins here. Learn the basics, earn initial wealth, unlock your first mine.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Ranks VI-X: Citizen</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Climb into the middle class. Access better mines, earn cosmetics, form gangs with friends.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Ranks XI-XV: The Patrician</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Join the elite. Unlock private mines, exclusive cosmetics, and significant wealth opportunities.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Ranks XVI-XX: The Senator</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Wield influence. Control territory, access rare enchantments, earn respect from the community.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Ranks XXI-XXV: The Emperor</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>Reach the apex. Ultimate power, exclusive cosmetics, god-tier mines, and eternal glory.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, marginBottom: '0.5rem' }}>Prestige: Ascend Again</h3>
              <p style={{ color: c.cream, opacity: 0.8 }}>After rank XXV, reset to ascend. Earn multipliers, unlock new cosmetics, prove your dedication.</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: c.gold, marginBottom: '2rem' }}>Economy Progression</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div style={{ padding: '1.5rem', backgroundColor: `${c.gold}08`, borderRadius: theme.radius.md }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>⛏</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, margin: 0 }}>Mining</h3>
                </div>
              </div>
              <p style={{ color: c.cream, opacity: 0.8, margin: 0 }}>Earn currency by mining in public or private mines. Higher ranks access more valuable materials.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${c.gold}08`, borderRadius: theme.radius.md }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🏪</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, margin: 0 }}>Trading</h3>
                </div>
              </div>
              <p style={{ color: c.cream, opacity: 0.8, margin: 0 }}>Create player shops, auction houses, and trade goods. The marketplace is completely player-driven.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${c.gold}08`, borderRadius: theme.radius.md }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>👥</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, margin: 0 }}>Gangs & Territory</h3>
                </div>
              </div>
              <p style={{ color: c.cream, opacity: 0.8, margin: 0 }}>Form gangs to control territory, earn bonuses, and compete on leaderboards for weekly rewards.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${c.gold}08`, borderRadius: theme.radius.md }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🏆</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, margin: 0 }}>Achievements</h3>
                </div>
              </div>
              <p style={{ color: c.cream, opacity: 0.8, margin: 0 }}>Unlock special rewards, cosmetics, and titles by completing server achievements and challenges.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link href="/leaderboards" style={{ backgroundColor: c.gold, color: c.charcoal, padding: '0.875rem 2rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', border: 'none', cursor: 'pointer', marginRight: '1rem' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}>
            View Leaderboards
          </Link>
          <Link href="/login" style={{ backgroundColor: 'transparent', color: c.gold, padding: '0.875rem 2rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-block', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${c.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            Start Playing
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}



