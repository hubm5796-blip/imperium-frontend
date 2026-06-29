'use client';

import Link from 'next/link';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import { useEffect, useState } from 'react';
import { theme } from '@/utils/theme';

const c = theme.colors;

export default function HomePage() {
  const [discordMessages, setDiscordMessages] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < theme.breakpoints.tablet);
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setDiscordMessages([
      { author: 'Player1', message: 'Just hit rank XXV! Prestige incoming 🚀', timestamp: '2h ago' },
      { author: 'Founder2', message: 'Voting on cosmetics now - which faction armor? 👇', timestamp: '4h ago' },
      { author: 'StrategyGamer', message: 'Economy deep dive: exponential grind is actually fair...', timestamp: '6h ago' },
      { author: 'Storyteller', message: 'What if the Republican ending locks Imperial cosmetics?', timestamp: '8h ago' },
      { author: 'NewMember', message: 'Just joined. This game looks insane 👀', timestamp: '1d ago' },
    ]);
  }, []);

  return (
    <div style={{ backgroundColor: c.dark, color: c.cream, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <NavBar />

      {/* HERO - Organic Reveal */}
      <section style={{ backgroundColor: c.charcoal, borderBottom: `3px solid ${c.gold}`, padding: isMobile ? '4rem 1rem' : '6rem 1.5rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.03, backgroundImage: 'radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto' }}>
          <h1 style={{ fontSize: 'clamp(2.2rem, 8vw, 3.5rem)', fontFamily: 'Georgia, serif', fontWeight: 900, color: c.gold, marginBottom: '1rem', letterSpacing: '1px', textShadow: `0 4px 12px ${c.dark}66`, lineHeight: 1.1 }}>
            Climb from Rank I to XXV
          </h1>
          <p style={{ fontSize: isMobile ? '1rem' : '1.3rem', color: c.cream, opacity: 0.9, marginBottom: '2rem', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto 2rem' }}>
            Then prestige into centuries of progression. Story-driven economy. Zero pay-to-win.
          </p>
          <style>{`
            @media (max-width: 640px) {
              .hero-ctas { flex-direction: column !important; }
              .hero-ctas a, .hero-ctas button { width: 100% !important; display: block !important; }
            }
          `}</style>
          <div className="hero-ctas" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap', flexDirection: isMobile ? 'column' : 'row' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{
              backgroundColor: c.gold, color: c.charcoal, padding: '1rem 2.5rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', transition: theme.transitions.normal, border: 'none', cursor: 'pointer', boxShadow: `0 8px 20px ${c.gold}33`, fontFamily: 'Arial, sans-serif', minHeight: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-3px)'; e.target.style.boxShadow = `0 12px 30px ${c.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = `0 8px 20px ${c.gold}33`; }}>
              Join Discord
            </a>
            <Link href="/roadmap" style={{ backgroundColor: 'transparent', color: c.gold, padding: '1rem 2.5rem', border: `2px solid ${c.gold}`, borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 600, fontSize: '1rem', transition: theme.transitions.normal, display: 'inline-flex', fontFamily: 'Arial, sans-serif', minHeight: '44px', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => { e.target.style.backgroundColor = `${c.gold}15`; e.target.style.transform = 'translateY(-2px)'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)'; }}>
              View Roadmap
            </Link>
          </div>
        </div>
      </section>

      <main style={{ flex: 1, maxWidth: '1400px', margin: '0 auto', width: '100%', padding: isMobile ? '2rem 1rem' : '4rem 1.5rem' }}>

        {/* TRUST SIGNALS */}
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold }}>✓</div>
              <div style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.8 }}>Community-Driven</div>
              <div style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, marginTop: '0.5rem' }}>Built with player feedback</div>
            </div>
            <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold }}>I→XXV</div>
              <div style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.8 }}>Rank Progression</div>
              <div style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, marginTop: '0.5rem' }}>Grind to 100+ eventually</div>
            </div>
            <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, padding: '2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: c.gold }}>0%</div>
              <div style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.8 }}>Pay-to-Win</div>
              <div style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6, marginTop: '0.5rem' }}>Economy is player-driven</div>
            </div>
          </div>
        </section>

        {/* RANK PROGRESSION */}
        <section style={{ marginBottom: '4rem', backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: '2.5rem', boxShadow: theme.shadows.md }}>
          <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>Progression Path</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'monospace', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${c.gold}33` }}>
                  <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: c.gold, fontWeight: 700 }}>Rank</th>
                  <th style={{ textAlign: 'left', padding: '1rem 0.5rem', color: c.gold, fontWeight: 700 }}>Title</th>
                  <th style={{ textAlign: 'right', padding: '1rem 0.5rem', color: c.gold, fontWeight: 700 }}>Hours to Grind</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { rank: 'I', title: 'Plebs', hours: '0-3' },
                  { rank: 'V', title: 'Aedile', hours: '8-12' },
                  { rank: 'X', title: 'Quaestor', hours: '20-30' },
                  { rank: 'XV', title: 'Praetor', hours: '40-50' },
                  { rank: 'XX', title: 'Tribune', hours: '60-75' },
                  { rank: 'XXV', title: 'Consul', hours: '80-100' },
                ].map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: `1px solid ${c.gold}20` }}>
                    <td style={{ padding: '0.75rem 0.5rem', color: c.gold, fontWeight: 700 }}>{row.rank}</td>
                    <td style={{ padding: '0.75rem 0.5rem', color: c.cream }}>{row.title}</td>
                    <td style={{ textAlign: 'right', padding: '0.75rem 0.5rem', color: c.cream, opacity: 0.8 }}>{row.hours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.85rem', color: c.cream, opacity: 0.7, marginTop: '1rem' }}>
            Then prestige to unlock new eras. Cosmetics carry forward forever.
          </p>
        </section>

        {/* DISCORD COMMUNITY */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 700, color: c.gold, marginBottom: '1.5rem', marginTop: 0, fontFamily: 'Georgia, serif' }}>Founding Community</h2>
          <div style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '1.5rem' : '2rem', boxShadow: theme.shadows.md }}>
            {discordMessages.map((msg, idx) => (
              <div key={idx} style={{ borderBottom: idx < discordMessages.length - 1 ? `1px solid ${c.gold}15` : 'none', paddingBottom: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', flexDirection: isMobile ? 'column' : 'row', alignItems: isMobile ? 'flex-start' : 'center' }}>
                  <span style={{ fontWeight: 600, color: c.gold, fontSize: isMobile ? '0.85rem' : '0.9rem' }}>{msg.author}</span>
                  <span style={{ fontSize: '0.75rem', color: c.cream, opacity: 0.6 }}>{msg.timestamp}</span>
                </div>
                <p style={{ color: c.cream, opacity: 0.9, margin: 0, fontSize: '0.95rem', lineHeight: 1.5 }}>{msg.message}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-block', color: c.gold, textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem', padding: '0.75rem 1.5rem', border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, transition: theme.transitions.fast, minHeight: '44px', alignItems: 'center', justifyContent: 'center',
            }} onMouseEnter={(e) => { e.target.style.borderColor = c.gold; e.target.style.backgroundColor = `${c.gold}08`; }} onMouseLeave={(e) => { e.target.style.borderColor = `${c.gold}33`; e.target.style.backgroundColor = 'transparent'; }}>
              Join Discord →
            </a>
          </div>
        </section>

        {/* STORY TEASE */}
        <section style={{ marginBottom: '4rem', backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem' : '2.5rem', boxShadow: theme.shadows.md }}>
          <h2 style={{ fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 700, color: c.gold, marginTop: 0, marginBottom: '1.5rem', fontFamily: 'Georgia, serif' }}>Story Layer</h2>
          <div style={{ fontStyle: 'italic', color: c.cream, fontSize: isMobile ? '1rem' : '1.1rem', lineHeight: 1.8, marginBottom: '1.5rem', paddingLeft: '1rem', borderLeft: `3px solid ${c.gold}33`, fontFamily: 'Georgia, serif' }}>
            "Your choices shape Rome. Choose the Imperial path, and Republicans disappear. Choose Republican, and Nobles fall. Different ending each run. Different cosmetics. Different faction."
          </div>
          <p style={{ fontSize: '0.9rem', color: c.cream, opacity: 0.8 }}>
            <strong>4 Factions.</strong> Your choices shape the story. Multiple endings. Your story is one of 10+.
          </p>
        </section>

        {/* CORE PRINCIPLES */}
        <section style={{ marginBottom: '4rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {[
              { title: 'True Economy', desc: 'Player-driven marketplace. You set prices. Grind determines wealth, not money.' },
              { title: 'Story-Driven', desc: '4 factions. Your choices lock/unlock content. Different ending each prestige cycle.' },
              { title: 'Cosmetics Forever', desc: 'Earn cosmetics. Prestige, keep them. Accumulate across 8 historical eras.' },
            ].map((item, idx) => (
              <div key={idx} style={{ backgroundColor: c.charcoal, border: `1px solid ${c.gold}33`, borderRadius: theme.radius.md, padding: '1.5rem', textAlign: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: c.gold, margin: '0 0 0.75rem 0', fontFamily: 'Georgia, serif' }}>{item.title}</h3>
                <p style={{ color: c.cream, opacity: 0.8, margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA SECTION */}
        <section style={{ backgroundColor: `${c.gold}08`, border: `2px solid ${c.gold}33`, borderRadius: theme.radius.lg, padding: isMobile ? '2rem 1.5rem' : '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.5rem' : '1.8rem', fontWeight: 900, color: c.gold, margin: '0 0 1rem 0', fontFamily: 'Georgia, serif' }}>Ready to Shape the Launch?</h2>
          <p style={{ fontSize: isMobile ? '0.95rem' : '1rem', color: c.cream, opacity: 0.9, marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: 1.8 }}>
            Join our community discussing strategy, voting on cosmetics, and deciding story endings.
          </p>
          <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" style={{
            backgroundColor: c.gold, color: c.charcoal, padding: '1rem 3rem', borderRadius: theme.radius.md, textDecoration: 'none', fontWeight: 700, fontSize: '1rem', display: 'inline-flex', transition: theme.transitions.normal, minHeight: '44px', alignItems: 'center', justifyContent: 'center',
          }} onMouseEnter={(e) => { e.target.style.transform = 'translateY(-4px)'; e.target.style.boxShadow = `0 12px 30px ${c.gold}55`; }} onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = 'none'; }}>
            Join Discord
          </a>
        </section>

      </main>

      <Footer />
    </div>
  );
}


