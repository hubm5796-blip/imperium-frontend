'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon, type IconName } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { CurrencyGlyph } from '@/components/ui';
import {
  COSMETICS,
  COSMETIC_TYPE_LABELS,
  COSMETIC_RARITIES,
  materialGlyph,
  type Cosmetic,
  type CosmeticType,
  type CosmeticRarity,
} from '@/lib/gamedata';

type TypeFilter = 'ALL' | CosmeticType;
type RarityFilter = 'ALL' | CosmeticRarity;

const TYPE_TABS: TypeFilter[] = ['ALL', 'TRAIL', 'HAT', 'KILL_EFFECT', 'MINE_EFFECT'];

// Demo marketplace listings (static, since the trade API isn't live yet).
const MARKETPLACE: { id: string; seller: string; cosmetic: Cosmetic; price: number }[] = [
  { id: 'mk1', seller: 'CaesarAugustus', cosmetic: COSMETICS.find((c) => c.id === 'void_trail')!, price: 8500 },
  { id: 'mk2', seller: 'LegioX', cosmetic: COSMETICS.find((c) => c.id === 'crown_hat')!, price: 6200 },
  { id: 'mk3', seller: 'Spartacus', cosmetic: COSMETICS.find((c) => c.id === 'electric_mine')!, price: 4800 },
  { id: 'mk4', seller: 'PaxRomana', cosmetic: COSMETICS.find((c) => c.id === 'rainbow_kill')!, price: 5400 },
];

// Icon per cosmetic type for the equipped showcase.
const TYPE_ICON: Record<CosmeticType, IconName> = {
  TRAIL: 'zap',
  HAT: 'crown',
  KILL_EFFECT: 'swords',
  MINE_EFFECT: 'pickaxe',
};

export default function CosmeticsPage() {
  return (
    <DashboardShell>
      <CosmeticsHub />
    </DashboardShell>
  );
}

function CosmeticsHub() {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('ALL');
  const [rarityFilter, setRarityFilter] = useState<RarityFilter>('ALL');
  const [owned, setOwned] = useState<Set<string>>(() => new Set(['flame_trail', 'santa_hat', 'sparkle_mine']));
  const [equipped, setEquipped] = useState<Record<CosmeticType, string | null>>({
    TRAIL: 'flame_trail',
    HAT: 'santa_hat',
    KILL_EFFECT: null,
    MINE_EFFECT: 'sparkle_mine',
  });

  const filtered = useMemo(() => {
    return COSMETICS.filter((c) => {
      if (typeFilter !== 'ALL' && c.type !== typeFilter) return false;
      if (rarityFilter !== 'ALL' && c.rarity !== rarityFilter) return false;
      return true;
    }).sort((a, b) => COSMETIC_RARITIES[a.rarity].order - COSMETIC_RARITIES[b.rarity].order);
  }, [typeFilter, rarityFilter]);

  const counts = useMemo(() => {
    const byType: Record<string, number> = { ALL: COSMETICS.length };
    for (const c of COSMETICS) byType[c.type] = (byType[c.type] ?? 0) + 1;
    return byType;
  }, []);

  const ownedCount = owned.size;

  function toggleEquip(c: Cosmetic) {
    if (!owned.has(c.id)) return;
    setEquipped((prev) => ({ ...prev, [c.type]: prev[c.type] === c.id ? null : c.id }));
  }

  return (
    <div className="cosmetics">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Ars Cosmetica</span>
            <h1>
              Your <span className="text-gradient-gold">Adornments</span>
            </h1>
            <p>
              {ownedCount} of {COSMETICS.length} unlocked · equip trails, hats, kill effects and mine effects.
            </p>
          </div>
        </div>
      </header>

      {/* Equipped showcase */}
      <section className="block">
        <div className="block-head">
          <h2>Equipped Adornments</h2>
          <span className="block-sub">Currently worn</span>
        </div>
        <div className="equipped-grid">
          {(Object.keys(equipped) as CosmeticType[]).map((type, i) => {
            const id = equipped[type];
            const cos = id ? COSMETICS.find((c) => c.id === id) ?? null : null;
            const rarity = cos ? COSMETIC_RARITIES[cos.rarity] : null;
            return (
              <Reveal
                key={type}
                delay={i * 80}
                className={`card equipped-slot ${cos ? 'filled' : 'empty'}`}
                style={rarity ? ({ ['--slot-color' as string]: rarity.color } as React.CSSProperties) : undefined}
              >
                {cos && rarity ? (
                  <>
                    <div className="slot-glow" aria-hidden />
                    <div className="slot-top">
                      <span className="slot-type-icon" aria-hidden>
                        <Icon name={TYPE_ICON[type]} size={16} />
                      </span>
                      <span className="slot-type-label">{COSMETIC_TYPE_LABELS[type].replace(/s$/, '')}</span>
                      <span
                        className="slot-rarity"
                        style={{ color: rarity.color, borderColor: `${rarity.color}66` }}
                      >
                        {rarity.label}
                      </span>
                    </div>
                    <div className="slot-glyph" style={{ color: rarity.color }} aria-hidden>
                      {materialGlyph(cos.material)}
                    </div>
                    <div className="slot-name">{cos.name}</div>
                    <button
                      className="btn btn-sm btn-outline slot-unequip"
                      onClick={() => toggleEquip(cos)}
                    >
                      Unequip
                    </button>
                  </>
                ) : (
                  <>
                    <div className="slot-top">
                      <span className="slot-type-icon" aria-hidden>
                        <Icon name={TYPE_ICON[type]} size={16} />
                      </span>
                      <span className="slot-type-label">{COSMETIC_TYPE_LABELS[type].replace(/s$/, '')}</span>
                    </div>
                    <div className="slot-glyph empty-glyph" aria-hidden>
                      <Icon name="sparkles" size={26} />
                    </div>
                    <div className="slot-name muted">Nothing equipped</div>
                    <div className="slot-empty-hint">Equip from your collection below</div>
                  </>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Filter bar */}
      <section className="block">
        <div className="block-head">
          <h2>Your Collection</h2>
          <span className="block-sub">{filtered.length} items</span>
        </div>
        <Reveal className="filter-bar">
          <div className="tabs" role="tablist" aria-label="Cosmetic type">
            {TYPE_TABS.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={typeFilter === t}
                className={`tab ${typeFilter === t ? 'active' : ''}`}
                onClick={() => setTypeFilter(t)}
              >
                {t === 'ALL' ? 'All' : COSMETIC_TYPE_LABELS[t]}
                <span className="tab-count">{counts[t] ?? 0}</span>
              </button>
            ))}
          </div>
          <div className="rarity-filter">
            <label htmlFor="rarity-select" className="filter-label">
              Rarity
            </label>
            <select
              id="rarity-select"
              className="input select"
              value={rarityFilter}
              onChange={(e) => setRarityFilter(e.target.value as RarityFilter)}
            >
              <option value="ALL">All rarities</option>
              {(Object.keys(COSMETIC_RARITIES) as CosmeticRarity[]).map((r) => (
                <option key={r} value={r}>
                  {COSMETIC_RARITIES[r].label}
                </option>
              ))}
            </select>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="grid">
          {filtered.map((c, i) => {
            const isOwned = owned.has(c.id);
            const isEquipped = equipped[c.type] === c.id;
            const rarity = COSMETIC_RARITIES[c.rarity];
            return (
              <Reveal
                key={c.id}
                delay={Math.min(i * 40, 320)}
                as="article"
                className={`cos-card ${isOwned ? '' : 'locked'}`}
                style={{ borderColor: `${rarity.color}55`, ['--cos-color' as string]: rarity.color } as React.CSSProperties}
              >
                <div className="cos-glyph" aria-hidden>
                  {materialGlyph(c.material)}
                </div>
                <div className="cos-body">
                  <div className="cos-name-row">
                    <h3 className="cos-name">{c.name}</h3>
                    {!isOwned && (
                      <span className="lock-icon" aria-hidden>
                        <Icon name="lock" size={14} />
                      </span>
                    )}
                  </div>
                  <p className="cos-desc">{c.description}</p>
                  <div className="cos-tags">
                    <span className="rarity-badge" style={{ color: rarity.color, borderColor: `${rarity.color}66` }}>
                      {rarity.label}
                    </span>
                    <span className="type-badge">{COSMETIC_TYPE_LABELS[c.type].replace(/s$/, '')}</span>
                    {c.donor ? <span className="donor-badge">Donor</span> : null}
                  </div>
                </div>
                <div className="cos-foot">
                  {isOwned ? (
                    <button
                      className={`btn btn-sm ${isEquipped ? 'btn-outline equipped' : 'btn-gold'}`}
                      onClick={() => toggleEquip(c)}
                    >
                      {isEquipped ? (
                        <>
                          <Icon name="check" size={14} /> Equipped
                        </>
                      ) : (
                        'Equip'
                      )}
                    </button>
                  ) : (
                    <div className="cost">
                      <span className="cost-icon">
                        <CurrencyGlyph currency="auctoritas" size={14} />
                      </span>
                      <span className="cost-value">{c.cost.toLocaleString('en-US')}</span>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
          {filtered.length === 0 && (
            <div className="card empty">No cosmetics match these filters.</div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="block">
        <Reveal className="card cta-card">
          <div className="cta-glow" aria-hidden />
          <div className="cta-icon" aria-hidden>
            <Icon name="gift" size={28} />
          </div>
          <div className="cta-body">
            <h3>Unlock more adornments</h3>
            <p>Expand your collection from Praetorian crates, seasonal events, and the donor vault.</p>
          </div>
          <Link href="/dashboard/crates" className="btn btn-gold btn-glow cta-btn">
            Open Crates <Icon name="arrow-right" size={15} />
          </Link>
        </Reveal>
      </section>

      {/* Marketplace */}
      <section className="block">
        <div className="block-head">
          <h2>Marketplace</h2>
          <span className="block-sub">Player-to-player trading</span>
        </div>
        <div className="market-grid">
          {MARKETPLACE.map((m, i) => {
            const rarity = COSMETIC_RARITIES[m.cosmetic.rarity];
            return (
              <Reveal
                key={m.id}
                delay={Math.min(i * 60, 240)}
                className="card card-hover market-card"
                style={{ borderColor: `${rarity.color}44`, ['--cos-color' as string]: rarity.color } as React.CSSProperties}
              >
                <div className="market-top">
                  <span className="cos-glyph sm" aria-hidden>
                    {materialGlyph(m.cosmetic.material)}
                  </span>
                  <div className="market-meta">
                    <h3 className="market-name">{m.cosmetic.name}</h3>
                    <span className="market-seller">Sold by {m.seller}</span>
                  </div>
                </div>
                <div className="market-foot">
                  <div className="market-price">
                    <span className="cost-icon">
                      <CurrencyGlyph currency="denarius" size={14} />
                    </span>
                    <span>{m.price.toLocaleString('en-US')}</span>
                  </div>
                  <button className="btn btn-sm btn-outline">Buy</button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: COSMETICS_CSS }} />;
}

const COSMETICS_CSS = `
/* ===================== PAGE HEADER ===================== */
.cosmetics .page-header { margin-bottom: 2rem; }
.cosmetics .page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.cosmetics .page-header p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* ===================== BLOCK ===================== */
.cosmetics .block { margin-bottom: 2.25rem; }
.cosmetics .block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.cosmetics .block-head h2 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  font-weight: 700;
}
.cosmetics .block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ===================== EQUIPPED SHOWCASE ===================== */
.equipped-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
}
.equipped-slot {
  position: relative;
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
  border-top: 2px solid var(--slot-color, var(--text-dim));
  overflow: hidden;
}
.equipped-slot.filled {
  box-shadow: 0 0 32px -16px color-mix(in srgb, var(--slot-color, var(--imperium-gold)) 60%, transparent);
}
.slot-glow {
  position: absolute;
  top: -50%;
  left: -10%;
  width: 120%;
  height: 120%;
  background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--slot-color, var(--imperium-gold)) 14%, transparent), transparent 60%);
  pointer-events: none;
}
.equipped-slot > * { position: relative; z-index: 1; }
.slot-top {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  width: 100%;
  justify-content: center;
  flex-wrap: wrap;
}
.slot-type-icon {
  color: var(--text-muted);
  display: inline-flex;
}
.slot-type-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--imperium-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.slot-rarity {
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  border: 1px solid;
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.slot-glyph {
  font-size: 2.6rem;
  line-height: 1;
  text-shadow: 0 0 24px color-mix(in srgb, var(--slot-color, var(--imperium-gold)) 50%, transparent);
}
.slot-glyph.empty-glyph {
  color: var(--text-dim);
  text-shadow: none;
  opacity: 0.5;
}
.slot-name {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--text);
}
.slot-name.muted { color: var(--text-muted); font-weight: 600; }
.slot-empty-hint {
  font-size: 0.76rem;
  color: var(--text-dim);
}
.slot-unequip { margin-top: 0.4rem; }

/* ===================== FILTER BAR ===================== */
.filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.85rem 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  background: var(--bg-card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
.tabs {
  display: flex;
  gap: 0.25rem;
  flex-wrap: wrap;
}
.tab {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
}
.tab:hover {
  color: var(--text);
  background: rgba(212, 175, 55, 0.06);
}
.tab.active {
  color: #1a1208;
  background: linear-gradient(135deg, var(--imperium-gold-light), var(--imperium-gold-dark));
  border-color: var(--imperium-gold);
}
.tab-count {
  font-size: 0.72rem;
  opacity: 0.8;
  font-family: var(--font-mono);
}
.rarity-filter {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.filter-label {
  font-size: 0.78rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
.select {
  width: auto;
  min-width: 160px;
  padding: 0.55rem 0.9rem;
  min-height: 40px;
}

/* ===================== COSMETICS GRID ===================== */
.grid {
  display: grid;
  gap: 1.1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
}
.cos-card {
  background: var(--bg-card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-top: 2px solid var(--cos-color, var(--imperium-gold));
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}
.cos-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--cos-color, var(--imperium-gold)) 8%, transparent), transparent 60%);
  pointer-events: none;
}
.cos-card > * { position: relative; z-index: 1; }
.cos-card:hover {
  transform: translateY(-4px);
  border-color: var(--cos-color, var(--border-strong));
  box-shadow: 0 18px 38px -20px rgba(0, 0, 0, 0.8), 0 0 28px -18px color-mix(in srgb, var(--cos-color, var(--imperium-gold)) 60%, transparent);
}
.cos-card.locked { opacity: 0.78; }
.cos-glyph {
  width: 56px;
  height: 56px;
  display: grid;
  place-items: center;
  font-size: 1.8rem;
  border-radius: var(--radius-md);
  border: 1px solid color-mix(in srgb, var(--cos-color, var(--imperium-gold)) 40%, transparent);
  background: color-mix(in srgb, var(--cos-color, var(--imperium-gold)) 12%, transparent);
  color: var(--cos-color, var(--imperium-gold));
}
.cos-glyph.sm {
  width: 44px;
  height: 44px;
  font-size: 1.4rem;
  flex-shrink: 0;
}
.cos-body { flex: 1; min-width: 0; }
.cos-name-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.cos-name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text);
}
.lock-icon { color: var(--text-dim); display: inline-flex; }
.cos-desc {
  font-size: 0.83rem;
  color: var(--text-muted);
  margin-top: 0.3rem;
  line-height: 1.55;
}
.cos-tags {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-top: 0.7rem;
}
.rarity-badge,
.type-badge,
.donor-badge {
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 700;
  border: 1px solid;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.type-badge {
  color: var(--text-muted);
  border-color: var(--border);
  background: rgba(255, 255, 255, 0.03);
}
.donor-badge {
  color: #7df9c0;
  border-color: rgba(125, 249, 192, 0.4);
  background: rgba(125, 249, 192, 0.08);
}
.cos-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(212, 175, 55, 0.08);
}
.equipped {
  border-color: rgba(16, 185, 129, 0.5) !important;
  color: #6ee7b7;
}
.cost {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--imperium-gold);
}
.cost-icon { font-size: 1rem; display: inline-flex; align-items: center; color: var(--imperium-gold); }
.cost-value { font-size: 1rem; }
.empty { padding: 2.5rem; text-align: center; color: var(--text-muted); }

/* ===================== CTA CARD ===================== */
.cta-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.6rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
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
.cta-body { flex: 1; }
.cta-body h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  margin-bottom: 0.2rem;
}
.cta-body p { color: var(--text-muted); font-size: 0.88rem; }
.cta-btn { flex-shrink: 0; }

/* ===================== MARKETPLACE ===================== */
.market-grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
}
.market-card { padding: 1.2rem; display: flex; flex-direction: column; gap: 1rem; }
.market-top { display: flex; align-items: center; gap: 0.75rem; }
.market-meta { min-width: 0; }
.market-name { font-family: var(--font-display); font-size: 1rem; font-weight: 700; color: var(--text); }
.market-seller { font-size: 0.78rem; color: var(--text-muted); }
.market-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(212, 175, 55, 0.08);
}
.market-price {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-mono);
  font-weight: 700;
  color: var(--imperium-gold-light);
}

/* ===================== RESPONSIVE ===================== */
@media (max-width: 560px) {
  .filter-bar { flex-direction: column; align-items: stretch; }
  .select { width: 100%; }
  .cta-card { flex-direction: column; text-align: center; }
}
`;
