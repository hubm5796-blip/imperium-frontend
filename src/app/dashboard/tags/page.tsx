'use client';

import { useMemo, useState } from 'react';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import {
  TAGS,
  TAG_RARITIES,
  TAG_RARITY_ORDER,
  type Tag,
  type TagRarity,
} from '@/lib/gamedata';

type RarityFilter = 'ALL' | TagRarity;

// Demo: which tags the player has unlocked (static until the unlock API is live).
const INITIAL_OWNED = new Set<string>([
  'prisoner', 'miner', 'rookie', 'newcomer', 'enforcer', 'crafter',
  'top_miner', 'speedster',
]);

export default function TagsPage() {
  return (
    <DashboardShell>
      <TagsManager />
    </DashboardShell>
  );
}

function TagsManager() {
  const { user } = useAuth();
  const name = user?.minecraft?.username ?? user?.discord.username ?? 'YourName';
  const [rarityFilter, setRarityFilter] = useState<RarityFilter>('ALL');
  const [owned] = useState<Set<string>>(INITIAL_OWNED);
  const [equippedId, setEquippedId] = useState<string | null>('miner');

  const equipped = useMemo(() => TAGS.find((t) => t.id === equippedId) ?? null, [equippedId]);

  const filtered = useMemo(() => {
    return TAGS.filter((t) => rarityFilter === 'ALL' || t.rarity === rarityFilter);
  }, [rarityFilter]);

  const ownedCount = TAGS.filter((t) => owned.has(t.id)).length;

  function toggleEquip(tag: Tag) {
    if (!owned.has(tag.id)) return;
    setEquippedId((prev) => (prev === tag.id ? null : tag.id));
  }

  return (
    <div className="tags">
      <header className="page-header">
        <h1>Tags</h1>
        <p>
          {ownedCount} of {TAGS.length} unlocked · your tag appears before your name in chat.
        </p>
      </header>

      {/* Preview */}
      <div className="card preview-card">
        <SectionLabel>Chat Preview</SectionLabel>
        <div className="preview-line">
          {equipped ? (
            <span className="preview-tag" style={{ color: TAG_RARITIES[equipped.rarity].color }}>
              {equipped.display}
            </span>
          ) : (
            <span className="preview-tag none">no tag equipped</span>
          )}
          <span className="preview-name">{name}:</span>
          <span className="preview-msg">Ave, citizens of Rome!</span>
        </div>
        <p className="preview-sub">
          {equipped
            ? `“${equipped.display} ${name}” is how others see you in chat.`
            : 'Equip a tag below to show it before your name.'}
        </p>
      </div>

      {/* Rarity filter chips */}
      <div className="rarity-row">
        <button
          className={`rarity-chip ${rarityFilter === 'ALL' ? 'active' : ''}`}
          onClick={() => setRarityFilter('ALL')}
        >
          All
        </button>
        {TAG_RARITY_ORDER.map((r) => (
          <button
            key={r}
            className={`rarity-chip ${rarityFilter === r ? 'active' : ''}`}
            style={{
              color: rarityFilter === r ? '#0a0a0a' : TAG_RARITIES[r].color,
              borderColor: `${TAG_RARITIES[r].color}66`,
              background: rarityFilter === r ? TAG_RARITIES[r].color : 'transparent',
            }}
            onClick={() => setRarityFilter(r)}
          >
            {TAG_RARITIES[r].label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <section className="grid">
        {filtered.map((tag) => {
          const isOwned = owned.has(tag.id);
          const isEquipped = equippedId === tag.id;
          const rarity = TAG_RARITIES[tag.rarity];
          return (
            <button
              key={tag.id}
              type="button"
              className={`tag-card ${isEquipped ? 'equipped' : ''} ${isOwned ? '' : 'locked'}`}
              style={{ borderColor: `${rarity.color}55` }}
              onClick={() => toggleEquip(tag)}
              disabled={!isOwned}
            >
              <span className="tag-text" style={{ color: rarity.color }}>
                {tag.display}
              </span>
              <span className="tag-rarity" style={{ color: rarity.color }}>
                {rarity.label}
              </span>
              <span className="tag-state">
                {isEquipped ? '✓ Equipped' : isOwned ? 'Tap to equip' : '🔒 Locked'}
              </span>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="card empty">No tags in this rarity yet.</div>
        )}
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

        .preview-card {
          padding: 1.4rem 1.5rem;
          margin-bottom: 1.5rem;
          background: linear-gradient(135deg, rgba(212, 175, 55, 0.06), transparent);
        }
        .preview-line {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          font-family: var(--font-mono);
          font-size: 1.05rem;
          padding: 0.8rem 1rem;
          background: rgba(0, 0, 0, 0.4);
          border-radius: var(--radius-md);
          border: 1px solid var(--border);
        }
        .preview-tag {
          font-weight: 700;
        }
        .preview-tag.none {
          color: var(--text-dim);
          font-style: italic;
          font-weight: 400;
        }
        .preview-name {
          color: var(--text);
          font-weight: 700;
        }
        .preview-msg {
          color: var(--text-muted);
        }
        .preview-sub {
          margin-top: 0.7rem;
          font-size: 0.84rem;
          color: var(--text-muted);
        }

        .rarity-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.5rem;
        }
        .rarity-chip {
          padding: 0.4rem 0.85rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: transparent;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: var(--transition);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .rarity-chip:hover {
          background: rgba(212, 175, 55, 0.08);
        }
        .rarity-chip.active {
          box-shadow: 0 6px 16px -8px rgba(0, 0, 0, 0.6);
        }

        .grid {
          display: grid;
          gap: 0.9rem;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
        }
        .tag-card {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding: 1.1rem;
          background: var(--bg-card);
          backdrop-filter: blur(14px);
          border: 1px solid var(--border);
          border-left-width: 3px;
          border-radius: var(--radius-lg);
          cursor: pointer;
          text-align: left;
          transition: var(--transition);
          color: inherit;
          font-family: inherit;
        }
        .tag-card:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 16px 32px -20px rgba(0, 0, 0, 0.8);
        }
        .tag-card.equipped {
          box-shadow: 0 0 0 1px var(--imperium-gold), 0 0 20px rgba(212, 175, 55, 0.2);
        }
        .tag-card.locked {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .tag-card:disabled {
          cursor: not-allowed;
        }
        .tag-text {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 1rem;
        }
        .tag-rarity {
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          font-weight: 700;
        }
        .tag-state {
          font-size: 0.78rem;
          color: var(--text-muted);
          margin-top: auto;
        }
        .empty {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
        }
      `}</style>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      {children}
      <style jsx>{`
        .section-label {
          font-family: var(--font-display);
          font-size: 0.72rem;
          font-weight: 600;
          color: var(--imperium-gold);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.9;
          margin-bottom: 0.6rem;
        }
      `}</style>
    </div>
  );
}
