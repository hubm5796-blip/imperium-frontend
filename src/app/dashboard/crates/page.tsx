'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { apiFetch } from '@/lib/api';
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

// Demo pity state — guaranteed-mythic after N openings without one.
const PITY_CAP = 30;
const PITY_CURRENT = 11;

interface Opening {
  id: string;
  crateName: string;
  reward: string;
  tierColor: string;
  tierLabel: string;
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

  // Fetch real key counts from the backend on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await apiFetch<{ keys: Record<string, number> }>('/api/player/crates');
        if (!cancelled && data.keys) {
          // Merge real data with the initial structure so all crate types appear
          setKeys((prev) => {
            const merged = { ...prev };
            for (const [type, count] of Object.entries(data.keys)) {
              merged[type] = count;
            }
            return merged;
          });
        }
      } catch {
        // Backend unreachable or no data yet — keep INITIAL_KEYS as fallback
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const totalKeys = Object.values(keys).reduce((s, n) => s + n, 0);
  const pityPct = Math.round((PITY_CURRENT / PITY_CAP) * 100);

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
          tierLabel: tier.label,
          when: 'Just now',
        },
        ...prev,
      ].slice(0, 10)
    );
    setOpening(null);
  }

  return (
    <div className="crates">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Thesaurus</span>
            <h1>
              The <span className="text-gradient-gold">Treasury Vaults</span>
            </h1>
            <p>Spend your keys on seven tiers of chests — from Common to the Divine Pantheon.</p>
          </div>
          <div className="key-pill">
            <span className="key-pill-icon" aria-hidden>🗝</span>
            <span className="key-pill-num">{totalKeys}</span>
            <span className="key-pill-label">keys</span>
          </div>
        </div>
      </header>

      {/* Pity system */}
      <section className="block">
        <Reveal className="card pity-card">
          <div className="pity-head">
            <div className="pity-title-wrap">
              <span className="pity-icon" aria-hidden><Icon name="star" size={20} /></span>
              <div>
                <div className="pity-label">Divine Pity</div>
                <div className="pity-desc">Guaranteed Mythic reward after {PITY_CAP} openings without one.</div>
              </div>
            </div>
            <div className="pity-count">
              <span className="pity-num">{PITY_CURRENT}</span>
              <span className="pity-of">/ {PITY_CAP}</span>
            </div>
          </div>
          <div className="pity-track">
            <div className="pity-fill" style={{ width: `${pityPct}%` }} />
          </div>
        </Reveal>
      </section>

      {/* Crate grid */}
      <section className="block">
        <div className="block-head">
          <h2>Vaults of the Empire</h2>
          <span className="block-sub">{CRATES.length} tiers</span>
        </div>
        <div className="crate-grid">
          {CRATES.map((crate, i) => {
            const tier = CRATE_TIERS[crate.tier];
            const owned = keys[crate.id] ?? 0;
            return (
              <Reveal
                key={crate.id}
                delay={Math.min(i * 50, 320)}
                as="article"
                className="crate-card"
                style={
                  {
                    ['--crate-color' as string]: tier.color,
                  } as React.CSSProperties
                }
              >
                <div className="crate-glow" aria-hidden />
                <div className="crate-tier">{tier.label}</div>
                <div className="crate-glyph" aria-hidden>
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
                  {crate.rewards.length > 4 && (
                    <span className="reward-more">+{crate.rewards.length - 4} more</span>
                  )}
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
                    Open
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Recent openings */}
      <section className="block">
        <div className="block-head">
          <h2>Recent Openings</h2>
          <span className="block-sub">Last 10</span>
        </div>
        {history.length === 0 ? (
          <Reveal className="card feed-empty">
            <span className="feed-empty-icon" aria-hidden><Icon name="gift" size={28} /></span>
            <p>No openings yet — open a crate to see your rewards here.</p>
          </Reveal>
        ) : (
          <div className="card activity-card">
            <ul className="feed">
              {history.map((h) => (
                <li key={h.id} className="feed-row">
                  <span className="feed-dot" style={{ background: h.tierColor, boxShadow: `0 0 8px ${h.tierColor}` }} aria-hidden />
                  <span className="feed-crate">{h.crateName}</span>
                  <span className="feed-arrow" aria-hidden>
                    <Icon name="arrow-right" size={13} />
                  </span>
                  <span className="feed-reward" style={{ color: h.tierColor }}>
                    {h.reward}
                  </span>
                  <span className="feed-tier" style={{ color: h.tierColor, borderColor: `${h.tierColor}66` }}>
                    {h.tierLabel}
                  </span>
                  <span className="feed-when">{h.when}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="block">
        <Reveal className="card cta-card">
          <div className="cta-glow" aria-hidden />
          <div className="cta-icon" aria-hidden><Icon name="coins" size={28} /></div>
          <div className="cta-body">
            <h3>Stock up on keys</h3>
            <p>Earn keys through daily voting, or claim them from the Imperial store.</p>
          </div>
          <div className="cta-actions">
            <Link href="/dashboard" className="btn btn-outline">
              <Icon name="star" size={15} /> Vote
            </Link>
            <a href="https://imperiummc.net/store" className="btn btn-gold btn-glow">
              Get Keys <Icon name="arrow-right" size={15} />
            </a>
          </div>
        </Reveal>
      </section>

      {opening && (
        <CrateOpenOverlay crate={opening} onComplete={(reward) => handleComplete(opening, reward)} onCancel={() => setOpening(null)} />
      )}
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
    const duration = 4500;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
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
      <div className="overlay-panel" style={{ ['--crate-color' as string]: tier.color } as React.CSSProperties}>
        {phase === 'spinning' ? (
          <>
            <div className="overlay-title">Opening {crate.name}…</div>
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
            <div className="reveal-glow" aria-hidden />
            <div className="reveal-glyph" aria-hidden>
              {materialGlyph(landed.material)}
            </div>
            <div className="reveal-tier">{tier.label} reward</div>
            <div className="reveal-name">{landed.display}</div>
            <div className="reveal-particles" aria-hidden>
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="particle"
                  style={{
                    animationDelay: `${i * 0.08}s`,
                    ['--dx' as string]: `${Math.cos((i / 12) * 6.28) * 130}px`,
                    ['--dy' as string]: `${Math.sin((i / 12) * 6.28) * 130}px`,
                  }}
                />
              ))}
            </div>
            <button className="btn btn-gold btn-glow claim-btn" onClick={handleClaim}>
              Claim Reward
            </button>
          </>
        )}
      </div>

      <style>{OVERLAY_CSS}</style>
    </div>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: CRATES_CSS }} />;
}

const CRATES_CSS = `
/* ===================== PAGE HEADER ===================== */
.crates .page-header { margin-bottom: 2rem; }
.crates .page-header-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
}
.crates .page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.crates .page-header p { color: var(--text-muted); font-size: 0.95rem; }

.key-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.6);
  border: 1px solid var(--border-strong);
  backdrop-filter: blur(8px);
}
.key-pill-icon { font-size: 1rem; }
.key-pill-num {
  font-family: var(--font-mono);
  font-weight: 800;
  font-size: 1.15rem;
  color: var(--imperium-gold-light);
}
.key-pill-label {
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--text-muted);
}

/* ===================== BLOCK ===================== */
.crates .block { margin-bottom: 2.25rem; }
.crates .block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.crates .block-head h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
.crates .block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ===================== PITY ===================== */
.pity-card {
  padding: 1.5rem;
  border-top: 2px solid #b06bd6;
  overflow: hidden;
}
.pity-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}
.pity-title-wrap { display: flex; align-items: center; gap: 0.85rem; }
.pity-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(176, 107, 214, 0.25), rgba(176, 107, 214, 0.08));
  border: 1px solid rgba(176, 107, 214, 0.4);
  color: #d39bff;
}
.pity-label {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text);
}
.pity-desc { font-size: 0.82rem; color: var(--text-muted); }
.pity-count { text-align: right; }
.pity-num {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  font-weight: 800;
  color: #d39bff;
}
.pity-of { font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-dim); }
.pity-track {
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}
.pity-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #b06bd6, #d39bff);
  box-shadow: 0 0 12px rgba(176, 107, 214, 0.6);
  transition: width 700ms var(--ease);
}

/* ===================== CRATE GRID ===================== */
.crate-grid {
  display: grid;
  gap: 1.1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 250px), 1fr));
}
.crate-card {
  position: relative;
  background: var(--bg-card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-top: 2px solid var(--crate-color, var(--imperium-gold));
  border-radius: var(--radius-lg);
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.7rem;
  transition: var(--transition);
  overflow: hidden;
}
.crate-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.8), 0 0 32px -16px color-mix(in srgb, var(--crate-color, var(--imperium-gold)) 60%, transparent);
}
.crate-glow {
  position: absolute;
  top: -40%;
  left: 0;
  right: 0;
  height: 100%;
  background: radial-gradient(ellipse at 50% 100%, color-mix(in srgb, var(--crate-color, var(--imperium-gold)) 14%, transparent), transparent 60%);
  pointer-events: none;
}
.crate-card > * { position: relative; z-index: 1; }
.crate-tier {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--crate-color, var(--imperium-gold));
}
.crate-glyph {
  font-size: 3rem;
  line-height: 1;
  color: var(--crate-color, var(--imperium-gold));
  text-shadow: 0 0 24px color-mix(in srgb, var(--crate-color, var(--imperium-gold)) 50%, transparent);
  animation: float 6s ease-in-out infinite;
}
.crate-name { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; color: var(--text); }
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
.reward-more { font-size: 0.74rem; color: var(--text-dim); text-align: center; }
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
.key-num { font-weight: 800; }
.key-label { color: var(--text-dim); font-size: 0.78rem; }
.open-btn:disabled { opacity: 0.4; cursor: not-allowed; }
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* ===================== FEED ===================== */
.activity-card { padding: 0.5rem; }
.feed { list-style: none; display: flex; flex-direction: column; }
.feed-row {
  display: grid;
  grid-template-columns: 14px auto 18px 1fr auto auto;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 1rem;
  border-bottom: 1px solid rgba(212, 175, 55, 0.06);
  font-size: 0.88rem;
}
.feed-row:last-child { border-bottom: none; }
.feed-row:hover { background: rgba(212, 175, 55, 0.04); }
.feed-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.feed-crate { color: var(--text-muted); }
.feed-arrow { color: var(--text-dim); display: inline-flex; }
.feed-reward { font-weight: 700; }
.feed-tier {
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  border: 1px solid;
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.feed-when { font-family: var(--font-mono); font-size: 0.76rem; color: var(--text-dim); white-space: nowrap; }
.feed-empty {
  padding: 2.5rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}
.feed-empty-icon { color: var(--text-dim); }
.feed-empty p { color: var(--text-muted); }

/* ===================== CTA ===================== */
.cta-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.6rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
  flex-wrap: wrap;
}
.cta-glow {
  position: absolute;
  top: -40%;
  right: -10%;
  width: 50%;
  height: 120%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.16), transparent 65%);
  pointer-events: none;
}
.cta-card > * { position: relative; z-index: 1; }
.cta-icon {
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.25), rgba(184, 146, 61, 0.1));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
}
.cta-body { flex: 1; min-width: 200px; }
.cta-body h3 { font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 0.2rem; }
.cta-body p { color: var(--text-muted); font-size: 0.88rem; }
.cta-actions { display: flex; gap: 0.6rem; flex-shrink: 0; }

/* ===================== RESPONSIVE ===================== */
@media (max-width: 560px) {
  .feed-row { grid-template-columns: 12px 1fr auto; }
  .feed-crate { grid-column: 2; }
  .feed-arrow { display: none; }
  .feed-reward { grid-column: 2; }
  .feed-tier { grid-column: 3; grid-row: 1; }
  .feed-when { grid-column: 2; font-size: 0.72rem; }
}
`;

const OVERLAY_CSS = `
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
  border: 1px solid color-mix(in srgb, var(--crate-color, var(--imperium-gold)) 50%, transparent);
  border-radius: var(--radius-xl);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.9);
  overflow: hidden;
}
.overlay-title {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--crate-color, var(--imperium-gold));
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
.reel { display: flex; gap: 12px; padding: 0 50%; will-change: transform; }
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
.reel-glyph { font-size: 2rem; }
.reel-label { font-size: 0.72rem; color: var(--text-muted); text-align: center; padding: 0 0.3rem; }
.reel-fade { position: absolute; top: 0; bottom: 0; width: 60px; pointer-events: none; z-index: 2; }
.reel-fade.left { left: 0; background: linear-gradient(90deg, rgba(5, 5, 5, 0.95), transparent); }
.reel-fade.right { right: 0; background: linear-gradient(270deg, rgba(5, 5, 5, 0.95), transparent); }
.overlay-hint { font-size: 0.8rem; color: var(--text-dim); }

.reveal-glow {
  position: absolute;
  inset: -40% -20%;
  z-index: 0;
  background: radial-gradient(circle, color-mix(in srgb, var(--crate-color, var(--imperium-gold)) 28%, transparent), transparent 70%);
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
  color: var(--crate-color, var(--imperium-gold));
  text-shadow: 0 0 30px var(--crate-color, var(--imperium-gold));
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
  color: var(--crate-color, var(--imperium-gold));
}
.reveal-name {
  position: relative;
  z-index: 1;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--text);
  text-align: center;
}
.reveal-particles { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.particle {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--crate-color, var(--imperium-gold));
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
.claim-btn { position: relative; z-index: 1; margin-top: 0.5rem; }
`;
