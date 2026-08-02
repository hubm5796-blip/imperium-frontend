'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import DashboardShell from '@/components/dashboard/DashboardShell';
import { Icon } from '@/components/ui';
import Reveal from '@/components/Reveal';
import { useAuth } from '@/context/AuthContext';
import {
  TAGS,
  TAG_RARITIES,
  TAG_RARITY_ORDER,
  type Tag,
  type TagRarity,
} from '@/lib/gamedata';

type RarityFilter = 'ALL' | TagRarity;

// The rarest tiers act as "titles" (long-form honorifics shown after the name),
// while everything else is a chat "tag" shown before the name.
const TITLE_RARITIES: TagRarity[] = ['LEGENDARY', 'PRESTIGE', 'STAFF'];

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
  const name = user?.minecraft?.username ?? user?.discord?.username ?? 'YourName';
  const [rarityFilter, setRarityFilter] = useState<RarityFilter>('ALL');
  const [owned] = useState<Set<string>>(INITIAL_OWNED);
  const [equippedTagId, setEquippedTagId] = useState<string | null>('miner');
  const [equippedTitleId, setEquippedTitleId] = useState<string | null>(null);

  const equippedTag = useMemo(() => TAGS.find((t) => t.id === equippedTagId) ?? null, [equippedTagId]);
  const equippedTitle = useMemo(() => TAGS.find((t) => t.id === equippedTitleId) ?? null, [equippedTitleId]);

  const isTitle = (t: Tag) => TITLE_RARITIES.includes(t.rarity);

  const tagsList = useMemo(() => TAGS.filter((t) => !isTitle(t)), []);
  const titlesList = useMemo(() => TAGS.filter((t) => isTitle(t)), []);

  const filteredTags = useMemo(
    () => tagsList.filter((t) => rarityFilter === 'ALL' || t.rarity === rarityFilter),
    [tagsList, rarityFilter]
  );

  const ownedCount = TAGS.filter((t) => owned.has(t.id)).length;

  function toggleTag(tag: Tag) {
    if (!owned.has(tag.id)) return;
    setEquippedTagId((prev) => (prev === tag.id ? null : tag.id));
  }
  function toggleTitle(tag: Tag) {
    if (!owned.has(tag.id)) return;
    setEquippedTitleId((prev) => (prev === tag.id ? null : tag.id));
  }

  return (
    <div className="tags">
      <Styles />

      <header className="page-header">
        <div className="page-header-top">
          <div>
            <span className="eyebrow">Inscriptiones</span>
            <h1>
              Tags &amp; <span className="text-gradient-gold">Titles</span>
            </h1>
            <p>
              {ownedCount} of {TAGS.length} unlocked · your tag appears before your name in chat.
            </p>
          </div>
        </div>
      </header>

      {/* Preview / equipped */}
      <section className="block">
        <div className="block-head">
          <h2>Currently Equipped</h2>
        </div>
        <Reveal className="card preview-card">
          <div className="preview-glow" aria-hidden />
          <div className="preview-row">
            <span className="preview-label">Chat Preview</span>
          </div>
          <div className="preview-line">
            {equippedTag ? (
              <span className="preview-tag" style={{ color: TAG_RARITIES[equippedTag.rarity].color }}>
                {equippedTag.display}
              </span>
            ) : (
              <span className="preview-tag none">no tag</span>
            )}
            <span className="preview-name">{name}</span>
            {equippedTitle && (
              <span className="preview-title" style={{ color: TAG_RARITIES[equippedTitle.rarity].color }}>
                {equippedTitle.display}
              </span>
            )}
            <span className="preview-colon">:</span>
            <span className="preview-msg">Ave, citizens of Rome!</span>
          </div>
          <p className="preview-sub">
            {equippedTag || equippedTitle
              ? 'This is how fellow citizens see you in chat and on the leaderboards.'
              : 'Equip a tag or title below to display it alongside your name.'}
          </p>

          <div className="equipped-chips">
            <div className={`equipped-chip ${equippedTag ? 'active' : ''}`}>
              <span className="ec-label">Tag</span>
              {equippedTag ? (
                <>
                  <span className="ec-value" style={{ color: TAG_RARITIES[equippedTag.rarity].color }}>
                    {equippedTag.display}
                  </span>
                  <button className="ec-clear" onClick={() => setEquippedTagId(null)} aria-label="Unequip tag">
                    <Icon name="arrow-left" size={13} />
                  </button>
                </>
              ) : (
                <span className="ec-value none">None equipped</span>
              )}
            </div>
            <div className={`equipped-chip ${equippedTitle ? 'active' : ''}`}>
              <span className="ec-label">Title</span>
              {equippedTitle ? (
                <>
                  <span className="ec-value" style={{ color: TAG_RARITIES[equippedTitle.rarity].color }}>
                    {equippedTitle.display}
                  </span>
                  <button className="ec-clear" onClick={() => setEquippedTitleId(null)} aria-label="Unequip title">
                    <Icon name="arrow-left" size={13} />
                  </button>
                </>
              ) : (
                <span className="ec-value none">None equipped</span>
              )}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Rarity filter */}
      <section className="block">
        <div className="block-head">
          <h2>Your Tags</h2>
          <span className="block-sub">{filteredTags.length} items</span>
        </div>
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

        <div className="grid">
          {filteredTags.map((tag, i) => {
            const isOwned = owned.has(tag.id);
            const isEquipped = equippedTagId === tag.id;
            const rarity = TAG_RARITIES[tag.rarity];
            return (
              <Reveal key={tag.id} delay={Math.min(i * 35, 320)} className="grid-cell">
                <button
                  type="button"
                  className={`tag-card ${isEquipped ? 'equipped' : ''} ${isOwned ? '' : 'locked'}`}
                  style={
                    {
                      ['--tag-color' as string]: rarity.color,
                      borderLeftColor: rarity.color,
                    } as React.CSSProperties
                  }
                  onClick={() => toggleTag(tag)}
                  disabled={!isOwned}
                >
                  <span className="tag-text" style={{ color: rarity.color }}>
                    {tag.display}
                  </span>
                  <span className="tag-rarity" style={{ color: rarity.color }}>
                    {rarity.label}
                  </span>
                  <span className="tag-state">
                    {isEquipped ? (
                      <>
                        <Icon name="check" size={13} /> Equipped
                      </>
                    ) : isOwned ? (
                      'Tap to equip'
                    ) : (
                      <>
                        <Icon name="lock" size={13} /> Locked
                      </>
                    )}
                  </span>
                </button>
              </Reveal>
            );
          })}
          {filteredTags.length === 0 && (
            <div className="card empty">No tags in this rarity yet.</div>
          )}
        </div>
      </section>

      {/* Titles */}
      {titlesList.length > 0 && (
        <section className="block">
          <div className="block-head">
            <h2>Titles</h2>
            <span className="block-sub">{titlesList.length} honorifics</span>
          </div>
          <div className="grid">
            {titlesList.map((tag, i) => {
              const isOwned = owned.has(tag.id);
              const isEquipped = equippedTitleId === tag.id;
              const rarity = TAG_RARITIES[tag.rarity];
              return (
                <Reveal key={tag.id} delay={Math.min(i * 50, 300)} className="grid-cell">
                  <button
                    type="button"
                    className={`tag-card title ${isEquipped ? 'equipped' : ''} ${isOwned ? '' : 'locked'}`}
                    style={
                      {
                        ['--tag-color' as string]: rarity.color,
                        borderLeftColor: rarity.color,
                      } as React.CSSProperties
                    }
                    onClick={() => toggleTitle(tag)}
                    disabled={!isOwned}
                  >
                    <span className="tag-text" style={{ color: rarity.color }}>
                      {tag.display}
                    </span>
                    <span className="tag-rarity" style={{ color: rarity.color }}>
                      {rarity.label}
                    </span>
                    <span className="tag-state">
                      {isEquipped ? (
                        <>
                          <Icon name="check" size={13} /> Equipped
                        </>
                      ) : isOwned ? (
                        'Tap to wear'
                      ) : (
                        <>
                          <Icon name="lock" size={13} /> Locked
                        </>
                      )}
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </section>
      )}

      {/* Info CTA */}
      <section className="block">
        <Reveal className="card cta-card">
          <div className="cta-glow" aria-hidden />
          <div className="cta-icon" aria-hidden><Icon name="trophy" size={26} /></div>
          <div className="cta-body">
            <h3>Earn more inscriptions</h3>
            <p>
              Unlock new tags and titles from achievements, seasonal events, and reaching new prestige tiers.
            </p>
          </div>
          <Link href="/dashboard" className="btn btn-outline cta-btn">
            View Achievements <Icon name="arrow-right" size={15} />
          </Link>
        </Reveal>
      </section>
    </div>
  );
}

function Styles() {
  return <style dangerouslySetInnerHTML={{ __html: TAGS_CSS }} />;
}

const TAGS_CSS = `
/* ===================== PAGE HEADER ===================== */
.tags .page-header { margin-bottom: 2rem; }
.tags .page-header h1 {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4.5vw, 2.6rem);
  font-weight: 900;
  margin: 0.35rem 0 0.25rem;
  line-height: 1.1;
}
.tags .page-header p { color: var(--text-muted); font-size: 0.95rem; }

/* ===================== BLOCK ===================== */
.tags .block { margin-bottom: 2.25rem; }
.tags .block-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 1rem;
  gap: 1rem;
}
.tags .block-head h2 { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; }
.tags .block-sub {
  font-size: 0.78rem;
  color: var(--text-dim);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

/* ===================== PREVIEW ===================== */
.preview-card {
  position: relative;
  padding: 1.4rem 1.5rem;
  border-top: 2px solid var(--imperium-gold);
  overflow: hidden;
}
.preview-glow {
  position: absolute;
  top: -40%;
  right: -10%;
  width: 50%;
  height: 120%;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.14), transparent 65%);
  pointer-events: none;
}
.preview-card > * { position: relative; z-index: 1; }
.preview-row { margin-bottom: 0.6rem; }
.preview-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--imperium-gold);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.preview-line {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  font-family: var(--font-mono);
  font-size: 1.05rem;
  padding: 0.85rem 1rem;
  background: rgba(0, 0, 0, 0.4);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
}
.preview-tag { font-weight: 700; }
.preview-tag.none { color: var(--text-dim); font-style: italic; font-weight: 400; }
.preview-title { font-style: italic; font-weight: 700; }
.preview-name { color: var(--text); font-weight: 700; }
.preview-colon { color: var(--text-dim); }
.preview-msg { color: var(--text-muted); }
.preview-sub { margin-top: 0.7rem; font-size: 0.84rem; color: var(--text-muted); }

.equipped-chips {
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}
.equipped-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.85rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: rgba(255, 255, 255, 0.02);
}
.equipped-chip.active {
  border-color: var(--border-strong);
  background: rgba(212, 175, 55, 0.06);
}
.ec-label {
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.ec-value { font-family: var(--font-mono); font-weight: 700; font-size: 0.88rem; }
.ec-value.none { color: var(--text-dim); font-weight: 400; font-style: italic; }
.ec-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid var(--border);
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: var(--transition);
}
.ec-clear:hover { color: var(--imperium-blood-light); border-color: var(--imperium-blood-light); }

/* ===================== RARITY FILTER ===================== */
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
.rarity-chip:hover { background: rgba(212, 175, 55, 0.08); }
.rarity-chip.active { box-shadow: 0 6px 16px -8px rgba(0, 0, 0, 0.6); }

/* ===================== GRID ===================== */
.grid {
  display: grid;
  gap: 0.9rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
}
.grid-cell { display: flex; }
.grid-cell > .tag-card { width: 100%; }
.tag-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.1rem;
  background: var(--bg-card);
  backdrop-filter: blur(14px);
  border: 1px solid var(--border);
  border-left: 3px solid var(--tag-color, var(--imperium-gold));
  border-radius: var(--radius-lg);
  cursor: pointer;
  text-align: left;
  transition: var(--transition);
  color: inherit;
  font-family: inherit;
  overflow: hidden;
}
.tag-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, color-mix(in srgb, var(--tag-color, var(--imperium-gold)) 8%, transparent), transparent 60%);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--transition);
}
.tag-card:hover:not(:disabled)::before { opacity: 1; }
.tag-card > * { position: relative; z-index: 1; }
.tag-card:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 16px 32px -20px rgba(0, 0, 0, 0.8);
  border-color: var(--tag-color, var(--border-strong));
}
.tag-card.equipped {
  box-shadow: 0 0 0 1px var(--tag-color, var(--imperium-gold)), 0 0 24px -6px color-mix(in srgb, var(--tag-color, var(--imperium-gold)) 50%, transparent);
}
.tag-card.title { border-left-width: 4px; }
.tag-card.locked { opacity: 0.55; cursor: not-allowed; }
.tag-card:disabled { cursor: not-allowed; }
.tag-text { font-family: var(--font-mono); font-weight: 700; font-size: 1rem; }
.tag-rarity {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
}
.tag-state {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: auto;
}
.empty { padding: 2rem; text-align: center; color: var(--text-muted); }

/* ===================== CTA ===================== */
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
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(232, 197, 99, 0.25), rgba(184, 146, 61, 0.1));
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
}
.cta-body { flex: 1; }
.cta-body h3 { font-family: var(--font-display); font-size: 1.15rem; margin-bottom: 0.2rem; }
.cta-body p { color: var(--text-muted); font-size: 0.88rem; }
.cta-btn { flex-shrink: 0; }

@media (max-width: 560px) {
  .cta-card { flex-direction: column; text-align: center; }
}
`;
