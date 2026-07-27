'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import {
  CRATES,
  CRATE_TIERS,
  rollCrate,
  materialGlyph,
  type Crate,
  type CrateReward,
} from '@/lib/gamedata';

const CRATE_GLYPH: Record<string, string> = {
  common: '📦',
  uncommon: '🪵',
  rare: '🔮',
  epic: '🟪',
  legendary: '🧈',
  mythic: '⭐',
  godly: '✦',
};

// Demo owned keys per crate id (static until the economy API is live).
const INITIAL_KEYS: Record<string, number> = {
  basic: 5,
  uncommon: 2,
  rare: 1,
  epic: 0,
  legendary: 0,
  mythic: 0,
  godly: 0,
};

interface Opening {
  id: string;
  crateName: string;
  reward: string;
  tierColor: string;
  when: string;
}

export default function CratesPage() {
  return (
    <DashboardShell>
      <CratesHub />
    </DashboardShell>
  );
}

function CratesHub() {
  const [keys, setKeys] = useState<Record<string, number>>(INITIAL_KEYS);
  const [opening, setOpening] = useState<Crate | null>(null);
  const [history, setHistory] = useState<Opening[]>([]);

  function handleOpen(crate: Crate) {
    if ((keys[crate.id] ?? 0) <= 0) return;
    setKeys((prev) => ({ ...prev, [crate.id]: Math.max(0, (prev[crate.id] ?? 0) - 1) }));
    setOpening(crate);
  }

  function handleComplete(crate: Crate, reward: CrateReward) {
    const tier = CRATE_TIERS[crate.tier];
    setHistory((prev) =>
      [
        {
          id: `${crate.id}-${Date.now()}`,
          crateName: crate.name,
          reward: reward.display,
          tierColor: tier.color,
          when: 'Just now',
        },
        ...prev,
      ].slice(0, 12)
    );
    setOpening(null);
  }

  return (
    <div className="crates">
      <header className="page-header">
        <h1>Crates</h1>
        <p>Spend your keys on seven tiers of chests — from Common to the Divine Pantheon.</p>
      </header>

      <section className="crate-grid">
        {CRATES.map((crate) => {
          const tier = CRATE_TIERS[crate.tier];
          const owned = keys[crate.id] ?? 0;
          return (
            <article
              key={crate.id}
              className="crate-card"
              style={{ borderColor: `${tier.color}55`, background: `radial-gradient(120% 80% at 50% 0%, ${tier.color}14, transparent 60%)` }}
            >
              <div className="crate-tier" style={{ color: tier.color }}>
                {tier.label}
              </div>
              <div className="crate-glyph" style={{ color: tier.color, textShadow: `0 0 24px ${tier.color}55` }} aria-hidden>
                {CRATE_GLYPH[crate.tier] ?? '🎁'}
              </div>
              <h3 className="crate-name">{crate.name}</h3>
              <div className="crate-rewards">
                {crate.rewards.slice(0, 4).map((r) => (
                  <span key={r.id} className="reward-chip" title={r.display}>
                    <span aria-hidden>{materialGlyph(r.material)}</span>
                    {r.display}
                  </span>
                ))}
                {crate.rewards.length > 4 && <span className="reward-more">+{crate.rewards.length - 4} more</span>}
              </div>
              <div className="crate-foot">
                <div className="key-count">
                  <span className="key-icon">🗝</span>
                  <span className="key-num">{owned}</span>
                  <span className="key-label">keys</span>
                </div>
                <button
                  className="btn btn-sm btn-gold open-btn"
                  disabled={owned <= 0}
                  onClick={() => handleOpen(crate)}
                >
                  Open Crate
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Recent openings */}
      <section className="feed-section">
        <h2>Recent Openings</h2>
        {history.length === 0 ? (
          <div className="card feed-empty">No openings yet — open a crate to see your rewards here.</div>
        ) : (
          <div className="feed">
            {history.map((h) => (
              <div key={h.id} className="feed-row">
                <span className="feed-dot" style={{ background: h.tierColor }} aria-hidden />
                <span className="feed-crate">{h.crateName}</span>
                <span className="feed-arrow">→</span>
                <span className="feed-reward">{h.reward}</span>
                <span className="feed-when">{h.when}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {opening && (
        <CrateOpenOverlay crate={opening} onComplete={(reward) => handleComplete(opening, reward)} onCancel={() => setOpening(null)} />
      )}

      <style jsx>{`
        .page-header {
          margin-bottom: 1.5rem;
        }
        .page-header h1 {
          font-size: clamp(1.6rem, 4vw, 2rem);
          font-weight: 900;
        }
        .page-header p {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .crate-grid {
          display: grid;
          gap: 1.1rem;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
          margin-bottom: 2.5rem;
        }
        .crate-card {
          background: var(--bg-card);
          backdrop-filter: blur(14px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 0.7rem;
          transition: var(--transition);
        }
        .crate-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.8);
        }
        .crate-tier {
          font-family: var(--font-display);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }
        .crate-glyph {
          font-size: 3rem;
          line-height: 1;
          animation: float 6s ease-in-out infinite;
        }
        .crate-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }
        .crate-rewards {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          width: 100%;
          margin: 0.2rem 0;
        }
        .reward-chip {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.3rem 0.6rem;
          border-radius: var(--radius-sm);
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border);
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .reward-more {
          font-size: 0.74rem;
          color: var(--text-dim);
          text-align: center;
        }
        .crate-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding-top: 0.6rem;
          border-top: 1px solid rgba(212, 175, 55, 0.08);
          gap: 0.5rem;
        }
        .key-count {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--imperium-gold-light);
        }
        .key-num {
          font-weight: 800;
        }
        .key-label {
          color: var(--text-dim);
          font-size: 0.78rem;
        }
        .open-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .feed-section h2 {
          font-size: 1.3rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }
        .feed {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .feed-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.7rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-size: 0.88rem;
        }
        .feed-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .feed-crate {
          color: var(--text-muted);
        }
        .feed-arrow {
          color: var(--text-dim);
        }
        .feed-reward {
          font-weight: 700;
          color: var(--imperium-gold-light);
          flex: 1;
        }
        .feed-when {
          font-size: 0.76rem;
          color: var(--text-dim);
        }
        .feed-empty {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

/** Full-screen crate opening overlay with a spinning reward reel. */
function CrateOpenOverlay({
  crate,
  onComplete,
  onCancel,
}: {
  crate: Crate;
  onComplete: (reward: CrateReward) => void;
  onCancel: () => void;
}) {
  const tier = CRATE_TIERS[crate.tier];
  // Build a long randomized strip of rewards for the reel.
  const reel = useMemo(() => {
    const items: CrateReward[] = [];
    for (let i = 0; i < 40; i++) {
      items.push(rollCrate(crate));
    }
    return items;
  }, [crate]);

  const [phase, setPhase] = useState<'spinning' | 'revealed'>('spinning');
  // Pre-decide the landing index (near the end so the reel scrolls far).
  const landingRef = useRef<number>(reel.length - 4);
  const [offset, setOffset] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    // Animate the reel scroll, then reveal.
    const landing = landingRef.current;
    const itemWidth = 124; // 112px item + 12px gap; keep in sync with CSS
    const target = landing * itemWidth;
    // Start far left then ease to target over ~4.5s via rAF.
    const duration = 4500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // ease-out cubic for the slow-down feel
      const eased = 1 - Math.pow(1 - t, 3);
      setOffset(target * eased);
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setPhase('revealed');
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  function handleClaim() {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete(reel[landingRef.current]);
  }

  const landed = reel[landingRef.current];

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={`Opening ${crate.name}`}>
      <div className="overlay-bg" onClick={phase === 'revealed' ? handleClaim : onCancel} />
      <div className="overlay-panel" style={{ borderColor: `${tier.color}66` }}>
        {phase === 'spinning' ? (
          <>
            <div className="overlay-title" style={{ color: tier.color }}>
              Opening {crate.name}…
            </div>
            <div className="reel-window">
              <div className="reel-pointer" aria-hidden>▼</div>
              <div className="reel" style={{ transform: `translateX(-${offset}px)` }}>
                {reel.map((r, i) => (
                  <div key={i} className="reel-item">
                    <span className="reel-glyph" aria-hidden>
                      {materialGlyph(r.material)}
                    </span>
                    <span className="reel-label">{r.display}</span>
                  </div>
                ))}
              </div>
              <div className="reel-fade left" />
              <div className="reel-fade right" />
            </div>
            <div className="overlay-hint">Slowing down…</div>
          </>
        ) : (
          <>
            <div className="reveal-glow" style={{ background: `radial-gradient(circle, ${tier.color}40, transparent 70%)` }} aria-hidden />
            <div className="reveal-glyph" style={{ color: tier.color, textShadow: `0 0 30px ${tier.color}` }} aria-hidden>
              {materialGlyph(landed.material)}
            </div>
            <div className="reveal-tier" style={{ color: tier.color }}>
              {tier.label} reward
            </div>
            <div className="reveal-name">{landed.display}</div>
            <div className="reveal-particles" aria-hidden>
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="particle" style={{ animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
            <button className="btn btn-gold claim-btn" onClick={handleClaim}>
              Claim Reward
            </button>
          </>
        )}
      </div>

      <style jsx>{`
        .overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: grid;
          place-items: center;
          padding: 1.5rem;
        }
        .overlay-bg {
          position: absolute;
          inset: 0;
          background: rgba(5, 5, 5, 0.85);
          backdrop-filter: blur(6px);
        }
        .overlay-panel {
          position: relative;
          width: min(620px, 100%);
          background: var(--imperium-onyx);
          border: 1px solid var(--border-strong);
          border-radius: var(--radius-xl);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.9);
        }
        .overlay-title {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 800;
        }

        .reel-window {
          position: relative;
          width: 100%;
          height: 140px;
          overflow: hidden;
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          background: rgba(0, 0, 0, 0.4);
          display: flex;
          align-items: center;
        }
        .reel-pointer {
          position: absolute;
          top: 4px;
          left: 50%;
          transform: translateX(-50%);
          color: var(--imperium-gold);
          font-size: 1.2rem;
          z-index: 3;
        }
        .reel {
          display: flex;
          gap: 12px;
          padding: 0 50%;
          will-change: transform;
        }
        .reel-item {
          flex: 0 0 112px;
          width: 112px;
          height: 110px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.3rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
        }
        .reel-glyph {
          font-size: 2rem;
        }
        .reel-label {
          font-size: 0.72rem;
          color: var(--text-muted);
          text-align: center;
          padding: 0 0.3rem;
        }
        .reel-fade {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 60px;
          pointer-events: none;
          z-index: 2;
        }
        .reel-fade.left {
          left: 0;
          background: linear-gradient(90deg, rgba(5, 5, 5, 0.95), transparent);
        }
        .reel-fade.right {
          right: 0;
          background: linear-gradient(270deg, rgba(5, 5, 5, 0.95), transparent);
        }
        .overlay-hint {
          font-size: 0.8rem;
          color: var(--text-dim);
        }

        .reveal-glow {
          position: absolute;
          inset: -40% -20%;
          z-index: 0;
          animation: pulse-soft 2s ease-in-out infinite;
        }
        @keyframes pulse-soft {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        .reveal-glyph {
          position: relative;
          z-index: 1;
          font-size: 4.5rem;
          animation: pop-in 500ms var(--ease) both;
        }
        @keyframes pop-in {
          0% { transform: scale(0.3); opacity: 0; }
          70% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .reveal-tier {
          position: relative;
          z-index: 1;
          font-family: var(--font-display);
          font-size: 0.78rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          font-weight: 700;
        }
        .reveal-name {
          position: relative;
          z-index: 1;
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text);
          text-align: center;
        }
        .reveal-particles {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .particle {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--imperium-gold);
          opacity: 0;
          animation: burst 1.4s ease-out forwards;
        }
        @keyframes burst {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          100% {
            transform: translate(calc(-50% + var(--dx, 120px)), calc(-50% + var(--dy, -120px))) scale(0);
            opacity: 0;
          }
        }
        .particle:nth-child(odd) { background: var(--imperium-gold-light); }
        .claim-btn {
          position: relative;
          z-index: 1;
          margin-top: 0.5rem;
        }
      `}</style>
    </div>
  );
}
