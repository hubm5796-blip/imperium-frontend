import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import {
  COSMETICS,
  COSMETIC_RARITIES,
  COSMETIC_TYPE_LABELS,
  TAGS,
  TAG_RARITIES,
  materialGlyph,
  type CosmeticType,
} from '@/lib/gamedata';

export const metadata: Metadata = {
  title: 'Cosmetics — Dress Like an Emperor',
  description:
    'The Imperium cosmetics showcase: 65 pickaxe skins, the crystal socketing system, 22+ collectible pets, 10 fun gadgets, trails and effects, and Roman tags and titles. All earned through play and supporter tiers.',
  alternates: { canonical: '/cosmetics' },
};

// ── Pickaxe skins (65 available — themed to metals and eras) ─────────────────
const PICKAXE_SKINS: { name: string; rarity: string; color: string; glyph: string }[] = [
  { name: 'Stone Hewer', rarity: 'Common', color: '#9aa0a6', glyph: '⛏️' },
  { name: 'Iron Striker', rarity: 'Common', color: '#9aa0a6', glyph: '⛏️' },
  { name: 'Gilded Pick', rarity: 'Uncommon', color: '#55ef9f', glyph: '🗡️' },
  { name: 'Glacier Maul', rarity: 'Rare', color: '#4adede', glyph: '❄️' },
  { name: 'Inferno Spire', rarity: 'Rare', color: '#4adede', glyph: '🔥' },
  { name: "Vulcan's Forge", rarity: 'Epic', color: '#b06bd6', glyph: '🌋' },
  { name: 'Emerald Fang', rarity: 'Epic', color: '#b06bd6', glyph: '💚' },
  { name: 'Diamond Scepter', rarity: 'Legendary', color: '#f5a623', glyph: '💎' },
  { name: "Midas' Touch", rarity: 'Legendary', color: '#f5a623', glyph: '👑' },
  { name: 'Nether Reaver', rarity: 'Mythic', color: '#ff4d4d', glyph: '⬛' },
  { name: 'Imperial Laurel', rarity: 'Mythic', color: '#ff4d4d', glyph: '🌿' },
  { name: 'Beacon of Rome', rarity: 'Mythic', color: '#ff4d4d', glyph: '🔆' },
];
const PICKAXE_TOTAL = 65;

// ── Crystal socketing ────────────────────────────────────────────────────────
const CRYSTAL_TYPES: { name: string; color: string; glyph: string; effect: string }[] = [
  { name: 'Ruby', color: '#e0533a', glyph: '🔴', effect: 'Cosmetic glow — warm crimson aura.' },
  { name: 'Sapphire', color: '#3f74c4', glyph: '🔵', effect: 'Cosmetic glow — deep ocean hue.' },
  { name: 'Emerald', color: '#17b978', glyph: '🟢', effect: 'Cosmetic glow — verdant trail.' },
  { name: 'Topaz', color: '#e8c563', glyph: '🟡', effect: 'Cosmetic glow — radiant gold light.' },
  { name: 'Amethyst', color: '#b06bd6', glyph: '🟣', effect: 'Cosmetic glow — royal violet shimmer.' },
  { name: 'Onyx', color: '#8a6a4a', glyph: '⚫', effect: 'Cosmetic glow — shadowed edge.' },
];
const SOCKETS = 4;

// ── Pets (22+) ───────────────────────────────────────────────────────────────
const PETS: { name: string; glyph: string; rarity: string }[] = [
  { name: 'Wolf of Mars', glyph: '🐺', rarity: 'Rare' },
  { name: 'Eagle of Jupiter', glyph: '🦅', rarity: 'Legendary' },
  { name: 'Lion of Nemea', glyph: '🦁', rarity: 'Mythic' },
  { name: 'Owl of Minerva', glyph: '🦉', rarity: 'Epic' },
  { name: 'Serpent of Asclepius', glyph: '🐍', rarity: 'Epic' },
  { name: 'Stag of Diana', glyph: '🦌', rarity: 'Rare' },
  { name: 'Bull of Mithras', glyph: '🐂', rarity: 'Legendary' },
  { name: 'Ram of Ammon', glyph: '🐏', rarity: 'Rare' },
  { name: 'Phoenix', glyph: '🔥', rarity: 'Mythic' },
  { name: 'Cerberus Pup', glyph: '🐕', rarity: 'Mythic' },
  { name: 'Dove of Venus', glyph: '🕊️', rarity: 'Uncommon' },
  { name: 'Raven of Dis', glyph: '🐦‍⬛', rarity: 'Epic' },
];
const PET_TOTAL = 22;

// ── Gadgets (10 fun tools) ───────────────────────────────────────────────────
const GADGETS: { name: string; glyph: string; desc: string }[] = [
  { name: 'Elysian Firework', glyph: '🎆', desc: 'Launch a Roman salute of golden sparks.' },
  { name: 'Chariot Mount', glyph: '🐎', desc: 'Ride a spectral chariot through the forum.' },
  { name: 'Thunderbolt', glyph: '⚡', desc: "Hurl Jupiter's cosmetic bolt across the plaza." },
  { name: 'Laurel Toss', glyph: '🌿', desc: 'Fling a wreath to a friend in celebration.' },
  { name: 'Aquila Banner', glyph: '🦅', desc: 'Plant the legion standard where you stand.' },
  { name: 'Fountain Jet', glyph: '⛲', desc: 'Raise a marble fountain on command.' },
  { name: 'Smoke Signal', glyph: '💨', desc: 'Send a colored plume skyward for your legion.' },
  { name: 'Marble Globe', glyph: '🔮', desc: 'Balance a spinning orb of stone on your palm.' },
  { name: 'Trumpet Fanfare', glyph: '📯', desc: 'Sound a triumphant brass call to nearby ears.' },
  { name: 'Ghost Lantern', glyph: '🏮', desc: 'Summon a floating lantern to light your path.' },
];

export default function CosmeticsPage() {
  // Pull trails/effects from existing gamedata, grouped by type.
  const byType = (t: CosmeticType) => COSMETICS.filter((c) => c.type === t).slice(0, 8);

  // Tags grouped by rarity — show a curated sample across rarities.
  const tagSample = TAGS.slice(0, 16);

  return (
    <SiteLayout>
      <Styles
        css={`
          .page-head {
            text-align: center;
            max-width: 780px;
            margin: 0 auto 3.5rem;
          }
          .page-title {
            font-size: clamp(2.25rem, 6vw, 3.5rem);
            font-weight: 900;
            margin-bottom: 1rem;
          }
          .page-lead {
            font-size: 1.1rem;
            color: var(--text-muted);
            line-height: 1.75;
          }
          .section {
            max-width: 1080px;
            margin: 0 auto 4.5rem;
          }
          .block-head {
            display: block;
            text-align: center;
            margin-bottom: 2.5rem;
          }
          .block-title {
            font-size: clamp(1.75rem, 4vw, 2.4rem);
            font-weight: 900;
            margin-bottom: 0.6rem;
          }
          .block-sub {
            color: var(--text-muted);
            max-width: 640px;
            margin: 0 auto;
            line-height: 1.7;
          }
          .count-chip {
            display: inline-flex;
            align-items: center;
            gap: 0.4rem;
            font-family: var(--font-mono);
            font-size: 0.8rem;
            color: var(--imperium-gold-light);
            padding: 0.25rem 0.75rem;
            border-radius: 999px;
            border: 1px solid var(--border);
            background: rgba(212, 175, 55, 0.06);
            margin-top: 0.5rem;
          }
          /* Generic cosmetic grid */
          .cos-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr));
          }
          .cos-card {
            padding: 1.4rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.6rem;
            border-top: 3px solid var(--cos-color);
          }
          .cos-icon {
            font-size: 2rem;
            width: 58px;
            height: 58px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: color-mix(in srgb, var(--cos-color) 14%, transparent);
            border: 1px solid color-mix(in srgb, var(--cos-color) 40%, transparent);
          }
          .cos-name {
            font-family: var(--font-display);
            font-size: 1rem;
            font-weight: 700;
            color: var(--imperium-gold);
          }
          .cos-tag {
            align-self: center;
          }
          /* Pickaxe */
          .pickaxe-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
          }
          .pickaxe-card {
            padding: 1.4rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.5rem;
            border: 1px solid color-mix(in srgb, var(--cos-color) 35%, var(--border));
          }
          .pickaxe-glyph {
            font-size: 2.4rem;
            line-height: 1;
            filter: drop-shadow(0 0 10px color-mix(in srgb, var(--cos-color) 40%, transparent));
          }
          .pickaxe-name {
            font-family: var(--font-display);
            font-size: 0.98rem;
            font-weight: 700;
            color: var(--cos-color);
          }
          /* Crystals */
          .crystal-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
          }
          .crystal-card {
            padding: 1.4rem;
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            border-left: 3px solid var(--cos-color);
          }
          .crystal-top {
            display: flex;
            align-items: center;
            gap: 0.6rem;
          }
          .crystal-glyph {
            font-size: 1.6rem;
            filter: drop-shadow(0 0 8px color-mix(in srgb, var(--cos-color) 50%, transparent));
          }
          .crystal-name {
            font-family: var(--font-display);
            font-weight: 700;
            color: var(--cos-color);
          }
          .crystal-effect {
            color: var(--text-muted);
            font-size: 0.86rem;
            line-height: 1.6;
          }
          .socket-demo {
            display: flex;
            gap: 0.5rem;
            justify-content: center;
            flex-wrap: wrap;
            margin-top: 1rem;
          }
          .socket-slot {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 1px dashed var(--border-strong);
            display: grid;
            place-items: center;
            font-size: 1.4rem;
            background: rgba(212, 175, 55, 0.04);
          }
          .socket-filled {
            border-style: solid;
            border-color: var(--cos-color);
            background: color-mix(in srgb, var(--cos-color) 12%, transparent);
          }
          .socket-caption {
            text-align: center;
            color: var(--text-muted);
            font-size: 0.85rem;
            margin-top: 0.85rem;
          }
          /* Pets */
          .pet-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
          }
          .pet-card {
            padding: 1.4rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.5rem;
          }
          .pet-glyph {
            font-size: 2.6rem;
            line-height: 1;
            animation: float 6s ease-in-out infinite;
          }
          .pet-name {
            font-family: var(--font-display);
            font-size: 1rem;
            font-weight: 700;
            color: var(--imperium-gold);
          }
          /* Gadgets */
          .gadget-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
          }
          .gadget-card {
            padding: 1.4rem;
            display: flex;
            gap: 0.85rem;
            align-items: flex-start;
          }
          .gadget-glyph {
            font-size: 1.8rem;
            width: 48px;
            height: 48px;
            display: grid;
            place-items: center;
            border-radius: var(--radius-md);
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--border);
            flex-shrink: 0;
          }
          .gadget-name {
            font-family: var(--font-display);
            font-size: 1.02rem;
            font-weight: 700;
            color: var(--imperium-gold);
            margin-bottom: 0.25rem;
          }
          .gadget-desc {
            color: var(--text-muted);
            font-size: 0.88rem;
            line-height: 1.6;
          }
          /* Tags */
          .tag-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.6rem;
            justify-content: center;
          }
          .tag {
            font-family: var(--font-mono);
            font-size: 0.82rem;
            font-weight: 600;
            padding: 0.3rem 0.7rem;
            border-radius: var(--radius-sm);
            border: 1px solid color-mix(in srgb, var(--cos-color) 45%, var(--border));
            background: color-mix(in srgb, var(--cos-color) 10%, transparent);
            color: var(--cos-color);
          }
          .tag-note {
            text-align: center;
            color: var(--text-muted);
            font-size: 0.9rem;
            margin-top: 1.5rem;
          }
          /* CTA */
          .cos-cta {
            text-align: center;
            margin-top: 1.5rem;
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-8px); }
          }
        `}
      />

      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Cosmetics</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Dress like an <span className="text-gradient-gold">Emperor</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            A showcase of the visual flair coming to Imperium — pickaxe skins, crystal socketing, a
            pet menagerie, fun gadgets, trails and effects, and Roman tags. All earned through play
            and prestige, never sold for power.
          </p>
        </Reveal>
      </section>

      {/* Pickaxe skins */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Pickaxe Skins</span>
          <h2 className="block-title">65 skins for your blade</h2>
          <p className="block-sub">
            Every pickaxe can wear a skin themed to metals, eras, and the Roman pantheon. Pure visual
            flair — no mining speed, no fortune, just style.
          </p>
          <span className="count-chip">{PICKAXE_TOTAL} Skins Available</span>
        </Reveal>
        <div className="pickaxe-grid">
          {PICKAXE_SKINS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 60}>
              <article
                className="card card-hover pickaxe-card"
                style={{ ['--cos-color' as string]: p.color }}
              >
                <span className="pickaxe-glyph" aria-hidden>
                  {p.glyph}
                </span>
                <span className="pickaxe-name">{p.name}</span>
                <span className="chip cos-tag" style={{ color: p.color, borderColor: `${p.color}55` }}>
                  {p.rarity}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Crystal socketing */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Crystal Socketing</span>
          <h2 className="block-title">Socket your steel with light</h2>
          <p className="block-sub">
            Crystal slots on your pickaxe and gear hold gems that emit a cosmetic glow. {SOCKETS}{' '}
            sockets per weapon — mix gems to find your signature hue.
          </p>
        </Reveal>
        <div className="crystal-grid">
          {CRYSTAL_TYPES.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 70}>
              <article
                className="card card-hover crystal-card"
                style={{ ['--cos-color' as string]: c.color }}
              >
                <div className="crystal-top">
                  <span className="crystal-glyph" aria-hidden>
                    {c.glyph}
                  </span>
                  <span className="crystal-name">{c.name}</span>
                </div>
                <p className="crystal-effect">{c.effect}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="card" style={{ marginTop: '1.5rem', padding: '1.75rem' }}>
            <div className="socket-demo">
              {CRYSTAL_TYPES.slice(0, SOCKETS).map((c) => (
                <span
                  key={c.name}
                  className="socket-slot socket-filled"
                  style={{ ['--cos-color' as string]: c.color }}
                  aria-hidden
                >
                  {c.glyph}
                </span>
              ))}
            </div>
            <p className="socket-caption">
              {SOCKETS} sockets — example loadout: {CRYSTAL_TYPES.slice(0, SOCKETS)
                .map((c) => c.name)
                .join(' · ')}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Pets */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Pets</span>
          <h2 className="block-title">A menagerie of {PET_TOTAL}+ companions</h2>
          <p className="block-sub">
            Beasts of myth and Rome follow at your heel through the forum. Each pet is a cosmetic
            companion — they never fight for you and never grant power.
          </p>
          <span className="count-chip">{PET_TOTAL}+ Pets to Collect</span>
        </Reveal>
        <div className="pet-grid">
          {PETS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 60}>
              <article className="card card-hover pet-card">
                <span className="pet-glyph" aria-hidden>
                  {p.glyph}
                </span>
                <span className="pet-name">{p.name}</span>
                <span className="chip">{p.rarity}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gadgets */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Gadgets</span>
          <h2 className="block-title">10 tools of pure revelry</h2>
          <p className="block-sub">
            Gadgets are fun, harmless toys for the plaza — fireworks, mounts, banners, and fanfares.
            Not a single one touches combat or progression.
          </p>
          <span className="count-chip">{GADGETS.length} Gadgets</span>
        </Reveal>
        <div className="gadget-grid">
          {GADGETS.map((g, i) => (
            <Reveal key={g.name} delay={(i % 3) * 70}>
              <article className="card card-hover gadget-card">
                <span className="gadget-glyph" aria-hidden>
                  {g.glyph}
                </span>
                <div>
                  <div className="gadget-name">{g.name}</div>
                  <p className="gadget-desc">{g.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Trails & effects (from live gamedata) */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Trails &amp; Effects</span>
          <h2 className="block-title">The wake of a god</h2>
          <p className="block-sub">
            {COSMETIC_TYPE_LABELS.TRAIL}, hats, kill effects, and mine effects themed to the Roman
            pantheon. These come straight from the live cosmetic config — exactly what ships in-game.
          </p>
        </Reveal>
        <div className="cos-grid">
          {byType('TRAIL').map((c) => {
            const rarity = COSMETIC_RARITIES[c.rarity];
            return (
              <article
                key={c.id}
                className="card card-hover cos-card"
                style={{ ['--cos-color' as string]: rarity.color }}
              >
                <span className="cos-icon" aria-hidden>
                  {materialGlyph(c.material)}
                </span>
                <span className="cos-name">{c.name}</span>
                <span className="chip cos-tag" style={{ color: rarity.color, borderColor: `${rarity.color}55` }}>
                  {rarity.label} Trail
                </span>
              </article>
            );
          })}
          {byType('KILL_EFFECT').map((c) => {
            const rarity = COSMETIC_RARITIES[c.rarity];
            return (
              <article
                key={c.id}
                className="card card-hover cos-card"
                style={{ ['--cos-color' as string]: rarity.color }}
              >
                <span className="cos-icon" aria-hidden>
                  {materialGlyph(c.material)}
                </span>
                <span className="cos-name">{c.name}</span>
                <span className="chip cos-tag" style={{ color: rarity.color, borderColor: `${rarity.color}55` }}>
                  {rarity.label} Kill
                </span>
              </article>
            );
          })}
        </div>
      </section>

      {/* Tags & titles */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Tags &amp; Titles</span>
          <h2 className="block-title">A name etched in legend</h2>
          <p className="block-sub">
            Tags appear before your name in chat — earned through rank, prestige, achievement, and
            season. They signal where you have been, not what you have bought.
          </p>
        </Reveal>
        <Reveal>
          <div className="card" style={{ padding: '2rem' }}>
            <div className="tag-grid">
              {tagSample.map((t) => {
                const rarity = TAG_RARITIES[t.rarity];
                return (
                  <span
                    key={t.id}
                    className="tag"
                    style={{ ['--cos-color' as string]: rarity.color }}
                  >
                    {t.display}
                  </span>
                );
              })}
            </div>
            <p className="tag-note">
              A sample of {TAGS.length} total tags across {Object.keys(TAG_RARITIES).length} rarity
              tiers — from Common to Legion and Achievement.
            </p>
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <Reveal>
        <div className="cos-cta">
          <Link href="/store" className="btn btn-outline">
            See the store
          </Link>
        </div>
      </Reveal>
    </SiteLayout>
  );
}
