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
        <Link href="/stats" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Progression</Link>
        <Link href="/community" style={{ color: colors.cream, textDecoration: 'none' }}>Community</Link>
        <Link href="/leaderboards" style={{ color: colors.cream, textDecoration: 'none' }}>Rankings</Link>
        <a href="https://store.imperiummc.net/" target="_blank" rel="noopener noreferrer" style={{ color: colors.cream, textDecoration: 'none' }}>Shop</a>
        <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Discord</a>
        <Link href="/login" style={{ color: colors.gold, textDecoration: 'none', fontWeight: 600 }}>Sign In</Link>
      </div>
    </div>
  </nav>
);

export default function StatsPage() {
  return (
    <div style={{ backgroundColor: colors.dark, color: colors.cream, minHeight: '100vh' }}>
      <NavBar />

      <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '1rem' }}>Progression & Statistics</h1>
          <p style={{ fontSize: '1.1rem', color: colors.cream, opacity: 0.8, maxWidth: '700px', margin: '0 auto' }}>
            Understand how progression works in IMPERIUM. From slave to emperor, every rank unlocks new opportunities.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>25</div>
            <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Ranks (I-XXV)</div>
          </div>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>100+</div>
            <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Enchantments</div>
          </div>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>∞</div>
            <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>Prestige Levels</div>
          </div>
          <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '2rem', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', fontWeight: 900, color: colors.gold, marginBottom: '0.5rem' }}>0%</div>
            <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>P2W</div>
          </div>
        </div>

        <div style={{ backgroundColor: `${colors.gold}08`, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '3rem', marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem' }}>The 25-Rank System</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Ranks I-V: The Slave</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Your journey begins here. Learn the basics, earn initial wealth, unlock your first mine.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Ranks VI-X: The Plebeian</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Climb into the middle class. Access better mines, earn cosmetics, form gangs with friends.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Ranks XI-XV: The Patrician</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Join the elite. Unlock private mines, exclusive cosmetics, and significant wealth opportunities.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Ranks XVI-XX: The Senator</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Wield influence. Control territory, access rare enchantments, earn respect from the community.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Ranks XXI-XXV: The Emperor</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>Reach the apex. Ultimate power, exclusive cosmetics, god-tier mines, and eternal glory.</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, marginBottom: '0.5rem' }}>Prestige: Ascend Again</h3>
              <p style={{ color: colors.cream, opacity: 0.8 }}>After rank XXV, reset to ascend. Earn multipliers, unlock new cosmetics, prove your dedication.</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: colors.charcoal, border: `1px solid ${colors.gold}33`, borderRadius: '12px', padding: '3rem' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: colors.gold, marginBottom: '2rem' }}>Economy Progression</h2>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div style={{ padding: '1.5rem', backgroundColor: `${colors.gold}08`, borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>⛏</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, margin: 0 }}>Mining</h3>
                </div>
              </div>
              <p style={{ color: colors.cream, opacity: 0.8, margin: 0 }}>Earn currency by mining in public or private mines. Higher ranks access more valuable materials.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${colors.gold}08`, borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🏪</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, margin: 0 }}>Trading</h3>
                </div>
              </div>
              <p style={{ color: colors.cream, opacity: 0.8, margin: 0 }}>Create player shops, auction houses, and trade goods. The marketplace is completely player-driven.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${colors.gold}08`, borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>👥</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, margin: 0 }}>Gangs & Territory</h3>
                </div>
              </div>
              <p style={{ color: colors.cream, opacity: 0.8, margin: 0 }}>Form gangs to control territory, earn bonuses, and compete on leaderboards for weekly rewards.</p>
            </div>
            <div style={{ padding: '1.5rem', backgroundColor: `${colors.gold}08`, borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>🏆</div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: colors.gold, margin: 0 }}>Achievements</h3>
                </div>
              </div>
              <p style={{ color: colors.cream, opacity: 0.8, margin: 0 }}>Unlock special rewards, cosmetics, and titles by completing server achievements and challenges.</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link href="/leaderboards" style={{ backgroundColor: colors.gold, color: colors.charcoal, padding: '0.875rem 2rem', borderRadius: '6px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', display: 'inline-block', border: 'none', cursor: 'pointer', marginRight: '1rem' }} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}>
            View Leaderboards
          </Link>
          <Link href="/login" style={{ backgroundColor: 'transparent', color: colors.gold, padding: '0.875rem 2rem', border: `2px solid ${colors.gold}`, borderRadius: '6px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: 'all 300ms', display: 'inline-block', cursor: 'pointer' }} onMouseEnter={e => { e.currentTarget.style.backgroundColor = `${colors.gold}15`; }} onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; }}>
            Start Playing
          </Link>
        </div>
      </main>

      <footer style={{ backgroundColor: colors.dark, borderTop: `1px solid ${colors.gold}33`, padding: '2rem 1.5rem', textAlign: 'center', marginTop: '4rem' }}>
        <div style={{ fontSize: '0.875rem', color: colors.cream, opacity: 0.7 }}>
          <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 Imperium MC</p>
        </div>
      </footer>
    </div>
  );
}


