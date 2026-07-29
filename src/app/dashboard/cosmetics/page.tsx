'use client';

import { useMemo, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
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
      <header className="page-header">
        <h1>Cosmetics</h1>
        <p>
          {ownedCount} of {COSMETICS.length} unlocked · equip trails, hats, kill effects and mine effects.
        </p>
      </header>

      {/* Filter bar */}
      <div className="filter-bar card">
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
      </div>

      {/* Grid */}
      <section className="grid">
        {filtered.map((c) => {
          const isOwned = owned.has(c.id);
          const isEquipped = equipped[c.type] === c.id;
          const rarity = COSMETIC_RARITIES[c.rarity];
          return (
            <article
              key={c.id}
              className={`cos-card ${isOwned ? '' : 'locked'}`}
              style={{ borderColor: `${rarity.color}55` }}
            >
              <div className="cos-glyph" style={{ background: `${rarity.color}1a`, borderColor: `${rarity.color}55` }} aria-hidden>
                {materialGlyph(c.material)}
              </div>
              <div className="cos-body">
                <div className="cos-name-row">
                  <h3 className="cos-name">{c.name}</h3>
                  {!isOwned && <span className="lock" aria-hidden>🔒</span>}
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
                    {isEquipped ? '✓ Equipped' : 'Equip'}
                  </button>
                ) : (
                  <div className="cost">
                    <span className="cost-icon"><CurrencyGlyph currency="auctoritas" size={14} /></span>
                    <span className="cost-value">{c.cost.toLocaleString('en-US')}</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && (
          <div className="empty card">No cosmetics match these filters.</div>
        )}
      </section>

      {/* Marketplace */}
      <section className="market">
        <div className="market-head">
          <h2>Marketplace</h2>
          <span className="chip">Player-to-player trading</span>
        </div>
        <div className="market-grid">
          {MARKETPLACE.map((m) => {
            const rarity = COSMETIC_RARITIES[m.cosmetic.rarity];
            return (
              <article key={m.id} className="card card-hover market-card" style={{ borderColor: `${rarity.color}44` }}>
                <div className="market-top">
                  <span className="cos-glyph sm" style={{ background: `${rarity.color}1a`, borderColor: `${rarity.color}55` }} aria-hidden>
                    {materialGlyph(m.cosmetic.material)}
                  </span>
                  <div className="market-meta">
                    <h3 className="market-name">{m.cosmetic.name}</h3>
                    <span className="market-seller">Sold by {m.seller}</span>
                  </div>
                </div>
                <div className="market-foot">
                  <div className="market-price">
                    <span className="cost-icon"><CurrencyGlyph currency="denarius" size={14} /></span>
                    <span>{m.price.toLocaleString('en-US')}</span>
                  </div>
                  <button className="btn btn-sm btn-outline">Buy</button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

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

        .filter-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.85rem 1rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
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

        .grid {
          display: grid;
          gap: 1.1rem;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
          margin-bottom: 2.5rem;
        }
        .cos-card {
          background: var(--bg-card);
          backdrop-filter: blur(14px);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          transition: var(--transition);
        }
        .cos-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 18px 38px -20px rgba(0, 0, 0, 0.8);
        }
        .cos-card.locked {
          opacity: 0.78;
        }
        .cos-glyph {
          width: 56px;
          height: 56px;
          display: grid;
          place-items: center;
          font-size: 1.8rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
          background: rgba(212, 175, 55, 0.08);
        }
        .cos-glyph.sm {
          width: 44px;
          height: 44px;
          font-size: 1.4rem;
        }
        .cos-body {
          flex: 1;
          min-width: 0;
        }
        .cos-name-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .cos-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }
        .lock {
          font-size: 0.9rem;
        }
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
          border-color: #10b981;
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
        .cost-icon {
          font-size: 1rem;
          display: inline-flex;
          align-items: center;
          color: var(--imperium-gold);
        }
        .cost-value {
          font-size: 1rem;
        }
        .empty {
          padding: 2.5rem;
          text-align: center;
          color: var(--text-muted);
        }

        .market-head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .market-head h2 {
          font-size: 1.3rem;
          font-weight: 800;
        }
        .market-grid {
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr));
        }
        .market-card {
          padding: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .market-top {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .market-meta {
          min-width: 0;
        }
        .market-name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text);
        }
        .market-seller {
          font-size: 0.78rem;
          color: var(--text-muted);
        }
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

        @media (max-width: 560px) {
          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .select {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
