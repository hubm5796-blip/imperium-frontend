'use client';

import { useState } from 'react';

/**
 * PayNow Store Template Preview — isolated page showing what the
 * ImperiumMC PayNow store will look like before deployment.
 * Accessible at /store/preview
 * 
 * This is a static mockup — no actual purchasing happens here.
 */

const RANKS = [
  { name: 'Peregrinus', price: '$4.99/mo', lifetime: '$14.99', color: '#a0a0a0', tier: 'I', perks: ['499 Aureus monthly', 'Cosmetic quota: 2 items', 'Basic donor trail'] },
  { name: 'Plebeian', price: '$9.99/mo', lifetime: '$29.99', color: '#55ff55', tier: 'II', perks: ['999 Aureus monthly', 'Legionary crate key', 'Cosmetic quota: 3 items'] },
  { name: 'Libertus', price: '$14.99/mo', lifetime: '$44.99', color: '#55ffff', tier: 'III', perks: ['1,499 Aureus monthly', '2x Legionary keys', 'Cosmetic quota: 4 items'] },
  { name: 'Eques', price: '$19.99/mo', lifetime: '$59.99', color: '#ff55ff', tier: 'IV', perks: ['1,999 Aureus monthly', 'Centurion crate key', 'Cosmetic quota: 5 items'] },
  { name: 'Patrician', price: '$29.99/mo', lifetime: '$89.99', color: '#ffd700', tier: 'V', perks: ['2,999 Aureus monthly', '2x Centurion keys', 'Patrician particle trail'] },
  { name: 'Consul', price: '$49.99/mo', lifetime: '$149.99', color: '#ff6b00', tier: 'VI', perks: ['4,999 Aureus monthly', '2x Praetorian keys', 'Senator particle trail'] },
  { name: 'Imperator', price: '$99.99/mo', lifetime: '$499.99', color: '#9b59b6', tier: 'VII', perks: ['9,999 Aureus monthly', '3x Triumph keys', 'Emperor trail + unlimited cosmetics + free rents'] },
];

const CRATE_KEYS = [
  { name: 'Basic Key', price: '$1.99', icon: '📦', desc: 'Plebeian\'s Chest' },
  { name: 'Uncommon Key', price: '$3.99', icon: '📦', desc: 'Legionary\'s Chest' },
  { name: 'Rare Key', price: '$6.99', icon: '📦', desc: 'Centurion\'s Vault' },
  { name: 'Epic Key', price: '$12.99', icon: '📦', desc: 'Praetorian\'s Hoard' },
  { name: 'Legendary Key', price: '$24.99', icon: '📦', desc: 'Senator\'s Treasury' },
  { name: 'Mythic Key', price: '$49.99', icon: '📦', desc: 'Caesar\'s Imperial Chest' },
];

const AUREUS_PACKS = [
  { amount: '500', price: '$4.99' },
  { amount: '1,000', price: '$9.99' },
  { amount: '2,500', price: '$19.99' },
  { amount: '5,000', price: '$34.99' },
];

export default function StorePreviewPage() {
  const [tab, setTab] = useState<'ranks' | 'crates' | 'aureus'>('ranks');
  const [billing, setBilling] = useState<'monthly' | 'lifetime'>('monthly');

  return (
    <div style={{
      minHeight: '100vh',
      background: '#131318',
      color: '#e5e5e5',
      fontFamily: "'Rajdhani', sans-serif",
      overflowX: 'hidden',
    }}>
      {/* Hero Background */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '400px',
        backgroundImage: 'url(https://images.unsplash.com/photo-1552832236-c55e3b7d4e1c?w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        opacity: 0.15,
        zIndex: 0,
        maskImage: 'linear-gradient(180deg, black 40%, transparent)',
        WebkitMaskImage: 'linear-gradient(180deg, black 40%, transparent)',
      }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 5, maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Hero */}
        <div style={{ textAlign: 'center', padding: '80px 0 40px' }}>
          <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.15em', color: '#FF6B00' }}>
            🏛️ Welcome to
          </p>
          <h1 style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            color: '#fff',
            textTransform: 'uppercase',
            margin: '8px 0',
          }}>
            ImperiumMC Store
          </h1>
          <div style={{ width: '80px', height: '3px', background: 'linear-gradient(90deg, #FF6B00, #9B59B6)', margin: '12px auto 24px', borderRadius: '2px' }} />
          <p style={{ color: '#ababb1', maxWidth: '600px', margin: '0 auto', fontSize: '1.05rem', lineHeight: 1.7 }}>
            Rome wasn't built in a day — but your empire starts now. Choose your rank, claim your power, build your legacy.
          </p>
        </div>

        {/* Feature Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px', marginBottom: '48px' }}>
          {[
            { icon: '⚔️', text: '100 Ranks + 25 Prestige' },
            { icon: '⛏️', text: '100 Unique Mines' },
            { icon: '✨', text: '126 Enchants + Crystals' },
            { icon: '🐉', text: '8 Bosses + 12 Dungeons' },
            { icon: '📜', text: '50-Chapter Story' },
            { icon: '🌐', text: '45 Languages + Bedrock' },
          ].map((f, i) => (
            <div key={i} style={{
              background: '#2a2a32',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '8px',
              padding: '16px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>{f.icon}</div>
              <p style={{ fontSize: '0.75rem', color: '#ababb1', fontWeight: 600 }}>{f.text}</p>
            </div>
          ))}
        </div>

        {/* Billing Toggle */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ display: 'inline-flex', background: '#1e1e24', borderRadius: '10px', padding: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <button
              onClick={() => setBilling('monthly')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontFamily: "'Cinzel', serif",
                fontSize: '0.9rem',
                transition: 'all 0.3s',
                background: billing === 'monthly' ? '#FF6B00' : 'transparent',
                color: billing === 'monthly' ? '#fff' : '#ababb1',
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('lifetime')}
              style={{
                padding: '10px 24px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontFamily: "'Cinzel', serif",
                fontSize: '0.9rem',
                transition: 'all 0.3s',
                background: billing === 'lifetime' ? '#9B59B6' : 'transparent',
                color: billing === 'lifetime' ? '#fff' : '#ababb1',
              }}
            >
              Lifetime
            </button>
          </div>
        </div>

        {/* Tab Switch */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
          {[
            { id: 'ranks' as const, label: 'Donor Ranks', icon: '👑' },
            { id: 'crates' as const, label: 'Crate Keys', icon: '📦' },
            { id: 'aureus' as const, label: 'Aureus', icon: '🪙' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: '10px 20px',
                borderRadius: '8px',
                border: `1px solid ${tab === t.id ? '#FF6B00' : 'rgba(255,255,255,0.1)'}`,
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.9rem',
                transition: 'all 0.3s',
                background: tab === t.id ? 'rgba(255,107,0,0.1)' : 'transparent',
                color: tab === t.id ? '#FF6B00' : '#ababb1',
              }}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {tab === 'ranks' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '64px' }}>
            {RANKS.map((rank, i) => (
              <div key={rank.name} style={{
                background: '#1e1e24',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '28px',
                transition: 'all 0.3s',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = rank.color;
                e.currentTarget.style.boxShadow = `0 0 20px ${rank.color}22`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              >
                {/* Tier badge */}
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '12px',
                  background: `${rank.color}22`,
                  color: rank.color,
                  border: `1px solid ${rank.color}44`,
                  borderRadius: '4px',
                  padding: '2px 8px',
                  fontSize: '0.7rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}>
                  Tier {rank.tier}
                </div>

                <h3 style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: rank.color,
                  marginBottom: '8px',
                }}>
                  {rank.name}
                </h3>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#fff',
                  marginBottom: '16px',
                  fontFamily: "'Cinzel', serif",
                }}>
                  {billing === 'monthly' ? rank.price.split('/')[0] : rank.lifetime}
                  <span style={{ fontSize: '0.9rem', color: '#ababb1', fontWeight: 400 }}>
                    {billing === 'monthly' ? '/mo' : ' one-time'}
                  </span>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
                  {rank.perks.map((perk, j) => (
                    <li key={j} style={{
                      padding: '6px 0',
                      fontSize: '0.9rem',
                      color: '#ababb1',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}>
                      <span style={{ color: '#FF6B00' }}>✦</span> {perk}
                    </li>
                  ))}
                </ul>

                <button style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  fontFamily: "'Cinzel', serif",
                  transition: 'all 0.3s',
                  background: `linear-gradient(135deg, ${rank.color}, ${rank.color}dd)`,
                  color: '#fff',
                }}>
                  Purchase {rank.name}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'crates' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '64px' }}>
            {CRATE_KEYS.map((crate, i) => (
              <div key={i} style={{
                background: '#1e1e24',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#FF6B00'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{crate.icon}</div>
                <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.1rem', color: '#fff', marginBottom: '4px' }}>{crate.name}</h4>
                <p style={{ fontSize: '0.8rem', color: '#ababb1', marginBottom: '12px' }}>{crate.desc}</p>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#FF6B00', marginBottom: '12px' }}>{crate.price}</div>
                <button style={{
                  width: '100%', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  fontWeight: 700, background: '#FF6B00', color: '#fff', fontSize: '0.85rem',
                }}>Buy Key</button>
              </div>
            ))}
          </div>
        )}

        {tab === 'aureus' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '64px' }}>
            {AUREUS_PACKS.map((pack, i) => (
              <div key={i} style={{
                background: '#1e1e24',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#9B59B6'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'; }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>🪙</div>
                <h4 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.1rem', color: '#fff', marginBottom: '4px' }}>{pack.amount} Aureus</h4>
                <p style={{ fontSize: '0.8rem', color: '#ababb1', marginBottom: '12px' }}>Premium Currency</p>
                <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#9B59B6', marginBottom: '12px' }}>{pack.price}</div>
                <button style={{
                  width: '100%', padding: '10px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  fontWeight: 700, background: '#9B59B6', color: '#fff', fontSize: '0.85rem',
                }}>Buy Aureus</button>
              </div>
            ))}
          </div>
        )}

        {/* Support Section */}
        <div style={{
          background: '#1e1e24',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '12px',
          padding: '40px',
          marginBottom: '32px',
        }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ width: '48px', height: '48px', background: '#2a2a32', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🛟</div>
            <div>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: '#ababb1', letterSpacing: '0.1em' }}>Need assistance?</p>
              <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>Support</h2>
            </div>
          </div>
          <p style={{ color: '#ababb1', lineHeight: 1.8, fontSize: '0.95rem' }}>
            Join our Discord community for support, updates, and events. All purchases support the server's development — ImperiumMC is run by a solo owner with AI-assisted development, every dollar goes toward making the server better.<br /><br />
            <span style={{ color: '#FF6B00', fontWeight: 700 }}>💰</span> All sales processed securely through PayNow.<br />
            <span style={{ color: '#FF6B00', fontWeight: 700 }}>🔄</span> Monthly subscriptions can be cancelled anytime.<br />
            <span style={{ color: '#FF6B00', fontWeight: 700 }}>❌</span> Refunds handled case-by-case (EU: 14-day withdrawal rights).
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
            <span style={{ padding: '10px 20px', background: '#FF6B00', color: '#fff', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>💬 Join Discord</span>
            <span style={{ padding: '10px 20px', background: '#FF6B00', color: '#fff', borderRadius: '8px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer' }}>📧 Contact Us</span>
          </div>
        </div>

        {/* Payment Section */}
        <div style={{
          background: '#1e1e24',
          border: '1px solid rgba(255,255,255,0.05)',
          borderRadius: '12px',
          padding: '40px',
          marginBottom: '64px',
        }}>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', marginBottom: '16px' }}>
            <div style={{ width: '48px', height: '48px', background: '#2a2a32', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🛡️</div>
            <div>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 700, color: '#ababb1', letterSpacing: '0.1em' }}>Secure & Instant</p>
              <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>Payments</h2>
            </div>
          </div>
          <p style={{ color: '#ababb1', lineHeight: 1.8, fontSize: '0.95rem' }}>
            <span style={{ color: '#FF6B00' }}>🔒</span> All transactions encrypted and processed by PayNow.gg<br />
            <span style={{ color: '#FF6B00' }}>⚡</span> Ranks and items delivered instantly in-game<br />
            <span style={{ color: '#FF6B00' }}>📧</span> Email receipt sent after purchase<br />
            <span style={{ color: '#FF6B00' }}>🎁</span> Purchases can be gifted to other players<br /><br />
            <span style={{ fontSize: '0.8rem' }}>Not affiliated with Mojang AB or Microsoft. All purchases are for digital goods on a private server.</span>
          </p>
        </div>

        {/* Preview Notice */}
        <div style={{
          textAlign: 'center',
          padding: '24px',
          background: 'rgba(255,107,0,0.05)',
          border: '1px solid rgba(255,107,0,0.2)',
          borderRadius: '12px',
          marginBottom: '40px',
        }}>
          <p style={{ color: '#FF6B00', fontSize: '0.85rem', fontWeight: 600 }}>
            ⚠️ This is a PREVIEW of the PayNow store template. No actual purchases can be made here.
          </p>
          <p style={{ color: '#ababb1', fontSize: '0.8rem', marginTop: '4px' }}>
            The real store will be at store.imperiummc.net when launched.
          </p>
        </div>

        {/* Footer */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '32px',
          paddingBottom: '48px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <p style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>© ImperiumMC {new Date().getFullYear()}. All Rights Reserved</p>
            <p style={{ fontSize: '0.75rem', color: '#ababb1', marginTop: '4px' }}>Not affiliated with Mojang AB or Microsoft.</p>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span style={{ fontSize: '0.8rem', color: '#ababb1', padding: '4px 8px', background: '#2a2a32', borderRadius: '4px' }}>🔒 TLS Secured</span>
            <span style={{ fontSize: '0.8rem', color: '#ababb1', padding: '4px 8px', background: '#2a2a32', borderRadius: '4px' }}>⚡ Instant Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
