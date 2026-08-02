import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Marketplace — The Trading Hub of the Empire',
  description:
    'The Imperium marketplace: an auction house for rare loot, a player-run trading post, NPC vendor shops, secure player-to-player trade, and a contraband black market. Four currencies, dynamic pricing, player-driven prices.',
  alternates: { canonical: '/marketplace' },
};

/* ── Trading avenues ──────────────────────────────────────────────────────── */
interface Avenue {
  icon: IconName;
  latin: string;
  title: string;
  tagline: string;
  desc: string;
  points: string[];
  accent: string;
}

const AVENUES: Avenue[] = [
  {
    icon: 'store',
    latin: 'Auctio',
    title: 'Auction House',
    tagline: 'Bid on the rarest loot in the realm',
    desc: 'The grand auction where legendary gear, rare cosmetics, and one-of-a-kind drops change hands. Outbid your rivals in Denarius — or set a buyout and walk away the victor.',
    points: [
      'List items with a starting bid and an optional instant-buyout price',
      'Outbidding extends the timer — no last-second sniping steals your prize',
      'A 5% auction fee flows into the treasury to fund legion payouts',
    ],
    accent: '#d4af37',
  },
  {
    icon: 'package',
    latin: 'Mercatus',
    title: 'Player Marketplace',
    tagline: 'List, browse, and buy between citizens',
    desc: 'The living trade exchange at the heart of Rome. Set your own stall, name your price in Denarius, and let supply and demand decide what your goods are worth.',
    points: [
      'List items for instant sale; buyers purchase at your set price',
      'A live price history tracks the rise and fall of every commodity',
      'Search by category, rarity, or enchant to find exactly what you need',
    ],
    accent: '#c9a227',
  },
  {
    icon: 'landmark',
    latin: 'Taberna',
    title: 'The Shop',
    tagline: 'The NPC vendor of last resort',
    desc: 'When no citizen will take your wares, the imperial vendor will — at a price. A baseline floor and ceiling for common goods, selling reagents, repair bills, and staple stock.',
    points: [
      'Sells reagents, repair materials, and common consumables for Denarius',
      'Buys unwanted loot at a fixed floor — your safety net against a flooded market',
      'Vendor prices set the baseline against which player prices are measured',
    ],
    accent: '#3e7cb1',
  },
  {
    icon: 'handshake',
    latin: 'Commercium',
    title: 'Secure Trade',
    tagline: 'Player-to-player, face to face',
    desc: 'A handshake deal, made safe. Meet a citizen in the trade plaza, lay out your offers in a secure window, and confirm only when both sides are satisfied. No scams, no grief.',
    points: [
      'Both players must confirm the final offer before any item moves',
      'Any change to either side resets confirmation — nothing slips through',
      'Trade tax applies to high-value exchanges, paid to the treasury',
    ],
    accent: '#e8c563',
  },
  {
    icon: 'alert',
    latin: 'Contraband',
    title: 'The Contraband Market',
    tagline: 'High reward. Higher risk.',
    desc: 'The shadow bazaar where forbidden goods change hands for staggering sums. The payouts are unmatched — but every deal carries a chance the Praetorian Guard seizes your haul.',
    points: [
      'Contraband items sell for far more than their lawful market value',
      'Each deal carries a seizure risk — lose the goods and pay a fine',
      'Repeated smuggling raises your heat, increasing the odds of a bust',
    ],
    accent: '#8b0000',
  },
];

/* ── Featured items showcase ──────────────────────────────────────────────── */
interface Featured {
  glyph: string;
  name: string;
  rarity: string;
  price: string;
  source: string;
  accent: string;
}

const FEATURED: Featured[] = [
  { glyph: '⚔', name: "Gladius of Mars", rarity: 'Mythic', price: '2,400,000 ◈', source: 'Auction House', accent: '#ff4d4d' },
  { glyph: '👑', name: 'Laurel of the Imperator', rarity: 'Legendary', price: '12,000 ⛁', source: 'Cosmetic Vendor', accent: '#f5a623' },
  { glyph: '🛡', name: "Lorica Praetoria", rarity: 'Legendary', price: '1,800,000 ◈', source: 'Player Market', accent: '#f5a623' },
  { glyph: '✦', name: 'Divine Crate Key', rarity: 'Godly', price: '300 ✦', source: 'Crate Vendor', accent: '#f5e1a4' },
  { glyph: '🔮', name: "Crystal of Minerva", rarity: 'Epic', price: '4,200 ⛁', source: 'Player Market', accent: '#b06bd6' },
  { glyph: '⭐', name: "Netherite Reliquary", rarity: 'Epic', price: '6,500 ⛁', source: 'Auction House', accent: '#b06bd6' },
];

/* ── Price guide ──────────────────────────────────────────────────────────── */
const PRICE_GUIDE: { item: string; tier: string; range: string; note: string }[] = [
  { item: 'Common ore (stack)', tier: 'Denarius', range: '500 – 2,000 ◈', note: 'Floor set by vendor buy price' },
  { item: 'Rare enchant reagent', tier: 'Auctoritas', range: '300 – 1,500 ⛁', note: 'Driven by fusing demand' },
  { item: 'Legendary gear drop', tier: 'Denarius', range: '500K – 3M ◈', note: 'Set by auction bidding wars' },
  { item: 'Cosmetic trail unlock', tier: 'Auctoritas', range: '750 – 12,000 ⛁', note: 'Fixed by rarity tier' },
  { item: 'Crate key (Mythic)', tier: 'Aureus', range: '120 ✦', note: 'Fixed by the crate system' },
  { item: 'Contraband haul', tier: 'Denarius', range: '5M – 40M ◈', note: 'Risk-priced, volatile' },
];

const CSS = `
  /* ===================== PAGE HEAD ===================== */
  .mkt-head { text-align: center; max-width: 780px; margin: 0 auto 4rem; }
  .mkt-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
  .mkt-lead { font-size: 1.1rem; color: var(--text-muted); line-height: 1.75; }

  /* ===================== AVENUE STAT STRIP ===================== */
  .mkt-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr)); gap: 1rem; margin-bottom: clamp(3.5rem, 8vw, 5.5rem); }
  .mkt-stat { text-align: center; padding: 1.35rem 1rem; }
  .mkt-stat-num { font-family: var(--font-display); font-size: clamp(1.6rem, 3vw, 2.1rem); font-weight: 800; color: var(--imperium-gold); line-height: 1; }
  .mkt-stat-lbl { font-size: 0.72rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-muted); margin-top: 0.4rem; }

  /* ===================== SECTION HEAD ===================== */
  .mkt-section { margin-bottom: clamp(3.5rem, 8vw, 6rem); }
  .mkt-block-head { text-align: center; max-width: 680px; margin: 0 auto 2.75rem; }
  .mkt-block-title { font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 900; margin-bottom: 0.75rem; }
  .mkt-block-lead { color: var(--text-muted); font-size: 1.02rem; line-height: 1.7; }

  /* ===================== AVENUE CARDS ===================== */
  .avenues { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
  .avenue { display: flex; flex-direction: column; height: 100%; border-top: 3px solid var(--av-accent); }
  .avenue-head { display: flex; align-items: flex-start; gap: 0.9rem; margin-bottom: 0.85rem; }
  .avenue-icon { width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-md); background: color-mix(in srgb, var(--av-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--av-accent) 32%, transparent); color: var(--av-accent); }
  .avenue-latin { font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--av-accent); display: block; }
  .avenue-title { font-size: 1.3rem; font-weight: 700; line-height: 1.15; }
  .avenue-tagline { font-size: 0.82rem; color: var(--text-muted); font-style: italic; margin-bottom: 0.85rem; }
  .avenue-desc { color: var(--text-muted); font-size: 0.92rem; line-height: 1.7; margin-bottom: 1rem; flex: 1; }
  .avenue-points { list-style: none; display: flex; flex-direction: column; gap: 0.45rem; margin: 0; padding: 0; }
  .avenue-points li { position: relative; padding-left: 1.25rem; font-size: 0.84rem; color: var(--text-muted); line-height: 1.55; }
  .avenue-points li::before { content: '◆'; position: absolute; left: 0; top: 0.05rem; color: var(--av-accent); font-size: 0.55rem; line-height: 1.55; }

  /* ===================== FEATURED SHOWCASE ===================== */
  .featured-grid { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); }
  .feat { display: flex; flex-direction: column; gap: 0.55rem; padding: 1.4rem; position: relative; overflow: hidden; }
  .feat::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: var(--feat-accent); opacity: 0.85; }
  .feat-glyph { width: 56px; height: 56px; display: grid; place-items: center; border-radius: var(--radius-md); background: color-mix(in srgb, var(--feat-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--feat-accent) 32%, transparent); font-size: 1.6rem; margin-bottom: 0.35rem; }
  .feat-name { font-size: 1.05rem; font-weight: 700; line-height: 1.2; }
  .feat-rarity { font-family: var(--font-display); font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--feat-accent); }
  .feat-price { font-family: var(--font-mono); font-size: 1rem; font-weight: 600; color: var(--imperium-gold); margin-top: auto; }
  .feat-source { font-size: 0.74rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em; }
  .feat-note { font-size: 0.78rem; color: var(--text-muted); font-style: italic; margin-top: 0.35rem; }

  /* ===================== PRICE GUIDE ===================== */
  .price-wrap { overflow-x: auto; border: 1px solid var(--border); border-radius: var(--radius-lg); background: var(--bg-card); }
  .price-table { width: 100%; border-collapse: separate; border-spacing: 0; font-family: var(--font-body); min-width: 620px; }
  .price-table thead th { font-family: var(--font-display); text-align: left; padding: 1rem 1.1rem; color: var(--imperium-gold); font-size: 0.76rem; letter-spacing: 0.12em; text-transform: uppercase; border-bottom: 1px solid var(--border-strong); background: rgba(212,175,55,0.04); }
  .price-table tbody td { padding: 0.9rem 1.1rem; border-bottom: 1px solid rgba(212,175,55,0.08); color: var(--text); font-size: 0.9rem; }
  .price-table tbody tr { transition: background var(--transition); }
  .price-table tbody tr:hover { background: rgba(212,175,55,0.05); }
  .price-table tbody tr:last-child td { border-bottom: none; }
  .price-tier { font-family: var(--font-display); font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--imperium-gold); }
  .price-range { font-family: var(--font-mono); font-weight: 600; color: var(--imperium-marble); white-space: nowrap; }
  .price-note { color: var(--text-muted); font-size: 0.84rem; }

  /* ===================== CTA ===================== */
  .mkt-cta { text-align: center; padding: clamp(2.25rem, 5vw, 3.5rem); display: flex; flex-direction: column; align-items: center; gap: 0.85rem; position: relative; overflow: hidden; border-radius: var(--radius-xl); border: 1px solid var(--border-strong); }
  .mkt-cta-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212,175,55,0.18), transparent 60%), linear-gradient(135deg, rgba(139,0,0,0.1), transparent 50%); z-index: 0; }
  .mkt-cta-inner { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 0.85rem; max-width: 560px; }
  .mkt-cta-mark { font-size: 2.5rem; color: var(--imperium-gold); }
  .mkt-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
  .mkt-cta p { color: var(--text-muted); line-height: 1.75; }
  .mkt-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.6rem; }

  @media (max-width: 560px) {
    .mkt-strip { grid-template-columns: repeat(2, 1fr); }
  }
`;

const STRIP_STATS: { num: string; lbl: string }[] = [
  { num: '5', lbl: 'Trading Avenues' },
  { num: '4', lbl: 'Currencies Accepted' },
  { num: '100%', lbl: 'Player-Set Prices' },
  { num: '24/7', lbl: 'Market Always Open' },
];

export default function MarketplacePage() {
  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* ───────────── HEADER ───────────── */}
      <section className="mkt-head">
        <Reveal>
          <span className="eyebrow">Marketplace</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mkt-title">
            The trading hub of<br />
            <span className="text-gradient-gold">the empire</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mkt-lead">
            Five avenues of commerce, four currencies, and prices set entirely by citizens. Whether
            you outbid rivals at auction, run a stall, or smuggle contraband past the guard — the
            market is yours to master.
          </p>
        </Reveal>
      </section>

      {/* ───────────── STAT STRIP ───────────── */}
      <Reveal>
        <section className="mkt-strip">
          {STRIP_STATS.map((s, i) => (
            <Reveal key={s.lbl} delay={(i % 4) * 60} className="card card-accent mkt-stat">
              <div className="mkt-stat-num">{s.num}</div>
              <div className="mkt-stat-lbl">{s.lbl}</div>
            </Reveal>
          ))}
        </section>
      </Reveal>

      {/* ───────────── TRADING AVENUES ───────────── */}
      <section className="mkt-section">
        <Reveal className="mkt-block-head">
          <span className="eyebrow">The Avenues</span>
          <h2 className="mkt-block-title">Five ways to trade</h2>
          <p className="mkt-block-lead">
            From the open auction to the shadow bazaar, every avenue of commerce in Imperium — each
            with its own rhythm, risk, and reward.
          </p>
        </Reveal>
        <div className="avenues">
          {AVENUES.map((av, i) => (
            <Reveal key={av.title} delay={(i % 2) * 80}>
              <article
                className="card card-hover avenue"
                style={{ ['--av-accent' as string]: av.accent } as React.CSSProperties}
              >
                <div className="avenue-head">
                  <div className="avenue-icon" aria-hidden>
                    <Icon name={av.icon} size={26} />
                  </div>
                  <div>
                    <span className="avenue-latin">{av.latin}</span>
                    <h3 className="avenue-title">{av.title}</h3>
                  </div>
                </div>
                <p className="avenue-tagline">{av.tagline}</p>
                <p className="avenue-desc">{av.desc}</p>
                <ul className="avenue-points">
                  {av.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── FEATURED SHOWCASE ───────────── */}
      <section className="mkt-section">
        <Reveal className="mkt-block-head">
          <span className="eyebrow">On the Block</span>
          <h2 className="mkt-block-title">Featured wares</h2>
          <p className="mkt-block-lead">
            A glimpse of the treasures moving through the market today. Prices and listings shown are
            illustrative — the real catalogue is set by the citizens come launch.
          </p>
        </Reveal>
        <div className="featured-grid">
          {FEATURED.map((f, i) => (
            <Reveal key={f.name} delay={(i % 3) * 70}>
              <article
                className="card card-hover feat"
                style={{ ['--feat-accent' as string]: f.accent } as React.CSSProperties}
              >
                <div className="feat-glyph" aria-hidden>{f.glyph}</div>
                <span className="feat-rarity">{f.rarity}</span>
                <h3 className="feat-name">{f.name}</h3>
                <span className="feat-price">{f.price}</span>
                <span className="feat-source">{f.source}</span>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="feat-note" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            Featured items are placeholders for the launch catalogue. Real listings, live prices, and
            bid history arrive with the realm.
          </p>
        </Reveal>
      </section>

      {/* ───────────── PRICE GUIDE ───────────── */}
      <section className="mkt-section">
        <Reveal className="mkt-block-head">
          <span className="eyebrow">The Ledger</span>
          <h2 className="mkt-block-title">Price guide</h2>
          <p className="mkt-block-lead">
            How the great commodities of the realm are valued. Some prices are fixed by the system;
            most are left to drift with supply and demand.
          </p>
        </Reveal>
        <Reveal>
          <div className="price-wrap">
            <table className="price-table">
              <thead>
                <tr>
                  <th>Commodity</th>
                  <th>Currency</th>
                  <th>Typical Range</th>
                  <th>How it&apos;s set</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_GUIDE.map((row) => (
                  <tr key={row.item}>
                    <td>{row.item}</td>
                    <td><span className="price-tier">{row.tier}</span></td>
                    <td><span className="price-range">{row.range}</span></td>
                    <td><span className="price-note">{row.note}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* ───────────── CTA ───────────── */}
      <Reveal>
        <section className="mkt-cta">
          <div className="mkt-cta-bg" aria-hidden />
          <div className="mkt-cta-inner">
            <div className="mkt-cta-mark" aria-hidden>⚖</div>
            <span className="eyebrow">The Market Awaits</span>
            <h2>Build your fortune, citizen</h2>
            <p>
              The marketplace opens with the realm. Join the legion now to help shape the catalogue,
              debate the pricing, and claim your stall before the doors open.
            </p>
            <div className="mkt-cta-actions">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Join the Legion
              </a>
              <Link href="/economy" className="btn btn-outline">
                How the economy works
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
