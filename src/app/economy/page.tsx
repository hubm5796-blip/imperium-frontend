import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Economy — Four Currencies, One Empire',
  description:
    'The Imperium economy explained: Denarius (mining), Auctoritas (enchants), Civitas (crystals & premium), and Aureus (store). Bank, Forum Mercatorum, voting, contracts, the tax system, 98 currency sinks, and anti-inflation measures across the Rome-themed economy.',
  alternates: { canonical: '/economy' },
};

/* ── Currency ledger ────────────────────────────────────────────────────────
   Each currency carries its earn-source, its spend-sink, and its accent so the
   page can render every section from one source of truth. */
interface CurrencyEntry {
  key: string;
  glyph: string;
  name: string;
  epithet: string;
  accent: string;
  source: string;
  sink: string;
  blurb: string;
  points: string[];
}

const CURRENCIES: CurrencyEntry[] = [
  {
    key: 'denarius',
    glyph: '◈',
    name: 'Denarius',
    epithet: 'The Coin of the Quarry',
    accent: '#d4af37',
    source: 'Mining & manual labour',
    sink: 'Trades, ranks, NPC vendors',
    blurb:
      'The standard silver of daily commerce across the empire. Every block you break and every shift you work in the mines pays out in Denarius — the lifeblood of trade between citizens.',
    points: [
      'Earned from mining, dungeon clears, boss drops, and quest bounties',
      'Spent on the player marketplace, rank-ups, and NPC vendor shops',
      'Taxed at the transaction window — the Treasury takes its cut',
    ],
  },
  {
    key: 'auctoritas',
    glyph: '⛁',
    name: 'Auctoritas',
    epithet: 'The Weight of Influence',
    accent: '#c9a227',
    source: 'Enchanting & prestige',
    sink: 'Cosmetics, unlocks, fusing',
    blurb:
      'Influence you cannot buy. Auctoritas accrues from mastery of the arcane — enchanting, fusing, and the long grind of prestige — and is spent on the rare cosmetics and unlocks money cannot reach.',
    points: [
      'Gained by disenchanting gear, completing enchant milestones, and prestiging',
      'Spent on cosmetic trails, hats, kill effects, and enchant reagents',
      'Untaxed and untradeable — a pure measure of effort, hoarded by the patient',
    ],
  },
  {
    key: 'civitas',
    glyph: '⎈',
    name: 'Civitas',
    epithet: 'The Civic Beacon',
    accent: '#3e7cb1',
    source: 'Crystals & community',
    sink: 'Legions, premiums, payouts',
    blurb:
      'The coin of citizenship and contribution. Civitas flows to those who fund their legion and stand for the realm — bankrolling community premiums and weekly legion payouts alike.',
    points: [
      'Earned from crystal socketing bonuses, legion dues, and civic events',
      'Funds your legion treasury and unlocks civic perks & premiums',
      'Paid out weekly to active legionnaires as a share of the war chest',
    ],
  },
  {
    key: 'aureus',
    glyph: '✦',
    name: 'Aureus',
    epithet: 'The Gold of the Store',
    accent: '#e8c563',
    source: 'Store & milestones',
    sink: 'Crate keys, exclusives',
    blurb:
      'The premium gold coin of the realm. Aureus is the one currency tied to the store, granted monthly by supporter tiers and spent on crate keys and premium exclusives.',
    points: [
      'Acquired from supporter tiers, milestone achievements, and seasonal events',
      'Spent on crate keys across all seven tiers and exclusive premium items',
      'Capped in daily purchases to keep the economy fair for free players',
    ],
  },
];

/* ── Economy systems (Bank, Forum, Voting, Contracts) ─────────────────────── */
const SYSTEMS: {
  icon: IconName;
  title: string;
  latin: string;
  desc: string;
  points: string[];
  accent: string;
}[] = [
  {
    icon: 'landmark',
    title: 'The Bank',
    latin: 'Argentaria',
    desc: 'The imperial treasury where the prudent grow their wealth and the ambitious borrow against it. Deposit for interest, or take a loan to fund your ascent.',
    points: [
      'Savings vaults pay daily interest on Denarius you lock away',
      'Loans front you capital, repaid with interest over time',
      'Defaults are tracked — a citizen who owes the Bank cannot rank up',
    ],
    accent: '#d4af37',
  },
  {
    icon: 'store',
    title: 'Forum Mercatorum',
    latin: 'The Market Square',
    desc: 'The great trade exchange at the heart of Rome. A living, player-run marketplace where every price is set by supply and demand — never by the server.',
    points: [
      'List items for sale in Denarius; buyers browse and purchase instantly',
      'A live price history tracks the rise and fall of every commodity',
      'Transaction tax is collected at the window into the imperial coffers',
    ],
    accent: '#c9a227',
  },
  {
    icon: 'gift',
    title: 'Voting Rewards',
    latin: 'Suffragium',
    desc: 'Citizens who cast their vote for the realm are rewarded for their loyalty. Daily voting keeps the server visible and lines your purse in the process.',
    points: [
      'Vote on listing sites each day for a bundle of Denarius and Auctoritas',
      'Streak milestones multiply your reward the longer you keep it up',
      'Weekly voting leaderboards grant bonus Civitas to the most loyal',
    ],
    accent: '#3e7cb1',
  },
  {
    icon: 'scroll',
    title: 'Contracts',
    latin: 'Pacta',
    desc: 'Binding agreements between citizens. Take on a contract to deliver goods, clear a dungeon, or hunt a rival — and be paid handsomely for seeing it through.',
    points: [
      'Daily and weekly contracts pay Denarius and Auctoritas on completion',
      'Prestige contracts unlock at higher ranks with far richer rewards',
      'Failure forfeits your deposit — the Treasury keeps the stake',
    ],
    accent: '#e8c563',
  },
];

/* ── Currency flow (faucet → player → sink) ───────────────────────────────── */
const FLOW = [
  {
    n: '01',
    kind: 'Faucet',
    title: 'The Faucet',
    desc: 'Currency enters the world through honest work — mining, voting, dungeons, bosses, events, and contracts. Each pays in its own coin.',
  },
  {
    n: '02',
    kind: 'Flow',
    title: 'The Citizen',
    desc: 'You hold the balance. Earn, bank, trade, and choose where your wealth flows — the economy is yours to shape.',
  },
  {
    n: '03',
    kind: 'Sink',
    title: 'The Sink',
    desc: 'Wealth leaves the world at the sinks: rank-ups, taxes, crate keys, cosmetics, and the vendor till. What drains keeps inflation in check.',
  },
];

/* ── Tax system ───────────────────────────────────────────────────────────── */
const TAXES: { name: string; rate: string; desc: string }[] = [
  {
    name: 'Wealth Tax',
    rate: 'Tiered',
    desc: 'A progressive levy on the largest hoards. The wealthiest citizens pay a higher rate, redistributing concentration and keeping the ladder climbable for newcomers.',
  },
  {
    name: 'Transaction Tax',
    rate: '%',
    desc: 'A small percentage skimmed from every marketplace sale and secure trade. It flows straight into the imperial treasury to fund legion payouts and event prizes.',
  },
];

/* ── Sink catalog (98 across 10 categories — highlights) ──────────────────── */
const SINK_CATEGORIES: { icon: IconName; name: string; count: number; examples: string }[] = [
  { icon: 'crown', name: 'Rank-Ups', count: 10, examples: 'Ten rank-up costs (I–X), each raising your multiplier' },
  { icon: 'landmark', name: 'Banking', count: 12, examples: 'Loan repayments, vault fees, interest sinks' },
  { icon: 'store', name: 'Vendors', count: 14, examples: 'NPC shop stock, reagents, repair bills' },
  { icon: 'sparkles', name: 'Enchanting', count: 16, examples: 'Fusing, socketing, re-rolling, disenchant fees' },
  { icon: 'gift', name: 'Cosmetics', count: 11, examples: 'Trails, hats, kill & mine effect unlocks' },
  { icon: 'star', name: 'Crate Keys', count: 7, examples: 'Seven tier keys, from Common to Godly' },
  { icon: 'swords', name: 'PvP & Arena', count: 9, examples: 'Arena entry fees, ELO resets, bounties' },
  { icon: 'map', name: 'Dungeons', count: 8, examples: 'Key costs, revives, fast-travel tolls' },
  { icon: 'users', name: 'Legions', count: 6, examples: 'Founding dues, war declarations, upgrades' },
  { icon: 'shield', name: 'Convenience', count: 5, examples: 'Teleports, name changes, cell décor' },
];

const SINK_TOTAL = SINK_CATEGORIES.reduce((s, c) => s + c.count, 0);

/* ── Anti-inflation measures ──────────────────────────────────────────────── */
const ANTI_INFLATION: { title: string; desc: string }[] = [
  {
    title: 'Progressive Wealth Tax',
    desc: 'The largest balances bleed the fastest, preventing any single citizen from hoarding the realm into ruin.',
  },
  {
    title: 'Tuned Faucet Rates',
    desc: 'Earning rates are balanced against the sinks so currency never floods the market faster than it can drain.',
  },
  {
    title: 'Daily Aureus Caps',
    desc: 'Premium coin purchases are capped per day, keeping store-bought wealth from dominating the economy.',
  },
  {
    title: 'Living Sinks',
    desc: 'Ninety-eight drains — from rank-ups to cosmetics — constantly pull currency back out of circulation.',
  },
];

/* ── Earning guide ────────────────────────────────────────────────────────── */
const EARNING: { icon: IconName; source: string; pays: string; rate: string; accent: string }[] = [
  { icon: 'pickaxe', source: 'Mining', pays: 'Denarius', rate: 'Steady, per block', accent: '#d7a878' },
  { icon: 'gift', source: 'Voting', pays: 'Denarius + Auctoritas', rate: 'Daily, streak-scaled', accent: '#3e7cb1' },
  { icon: 'map', source: 'Dungeons', pays: 'Denarius + loot', rate: 'Per clear, risk-scaled', accent: '#e0533a' },
  { icon: 'skull', source: 'Bosses', pays: 'Denarius + rare drops', rate: 'Per kill, weekly lockout', accent: '#8b0000' },
  { icon: 'trophy', source: 'Events', pays: 'Civitas + Aureus', rate: 'Seasonal, competitive', accent: '#f5a623' },
  { icon: 'scroll', source: 'Contracts', pays: 'Denarius + Auctoritas', rate: 'Daily / weekly bounties', accent: '#e8c563' },
];

const CSS = `
  /* ===================== PAGE HEAD ===================== */
  .eco-head { text-align: center; max-width: 760px; margin: 0 auto 4rem; }
  .eco-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
  .eco-lead { font-size: 1.1rem; color: var(--text-muted); line-height: 1.75; }

  /* ===================== SECTION HEAD ===================== */
  .eco-section { margin-bottom: clamp(3.5rem, 8vw, 6rem); }
  .eco-block-head { text-align: center; max-width: 680px; margin: 0 auto 2.75rem; }
  .eco-block-title { font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 900; margin-bottom: 0.75rem; }
  .eco-block-lead { color: var(--text-muted); font-size: 1.02rem; line-height: 1.7; }

  /* ===================== CURRENCY CARDS ===================== */
  .currencies { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); margin-bottom: 0; }
  .currency { border-top: 3px solid var(--cur-accent); display: flex; flex-direction: column; height: 100%; }
  .currency-top { display: flex; align-items: center; gap: 0.9rem; margin-bottom: 1rem; }
  .currency-icon {
    font-size: 1.75rem; width: 56px; height: 56px; display: grid; place-items: center;
    border-radius: var(--radius-md); background: color-mix(in srgb, var(--cur-accent) 12%, transparent);
    border: 1px solid color-mix(in srgb, var(--cur-accent) 35%, transparent); color: var(--cur-accent);
  }
  .currency-name { font-size: 1.45rem; font-weight: 800; color: var(--cur-accent); line-height: 1.1; }
  .currency-epithet { font-family: var(--font-display); font-size: 0.78rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-dim); }
  .currency-desc { color: var(--text-muted); line-height: 1.7; font-size: 0.93rem; margin-bottom: 1rem; flex: 1; }
  .currency-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem; }
  .currency-meta-cell { background: rgba(10,10,10,0.45); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 0.55rem 0.7rem; }
  .currency-meta-lbl { font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-dim); display: block; margin-bottom: 0.15rem; }
  .currency-meta-val { font-size: 0.82rem; color: var(--text); font-weight: 600; }
  .currency-points { list-style: none; display: flex; flex-direction: column; gap: 0.45rem; margin: 0; padding: 0; }
  .currency-points li { position: relative; padding-left: 1.35rem; font-size: 0.85rem; color: var(--text-muted); line-height: 1.55; }
  .currency-points li::before { content: '◆'; position: absolute; left: 0; top: 0; color: var(--cur-accent); font-size: 0.6rem; line-height: 1.5; }

  /* ===================== FLOW DIAGRAM ===================== */
  .flow-diagram { display: grid; grid-template-columns: 1fr; gap: 1.25rem; max-width: 980px; margin: 0 auto; }
  .flow-row { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: stretch; gap: 0.75rem; }
  .flow-node {
    background: linear-gradient(180deg, rgba(26,25,23,0.75), rgba(18,18,18,0.6)); border: 1px solid var(--border);
    border-radius: var(--radius-lg); padding: 1.5rem; text-align: center; position: relative; overflow: hidden; transition: var(--transition);
  }
  .flow-node:hover { border-color: var(--border-strong); transform: translateY(-4px); box-shadow: 0 20px 44px -20px rgba(0,0,0,0.7); }
  .flow-node::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--flow-accent), transparent); opacity: 0.7; }
  .flow-kind { font-family: var(--font-display); font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--flow-accent); display: block; margin-bottom: 0.5rem; }
  .flow-node h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
  .flow-node p { color: var(--text-muted); font-size: 0.85rem; line-height: 1.6; }
  .flow-arrow { display: grid; place-items: center; color: var(--imperium-gold); font-size: 1.5rem; opacity: 0.7; }
  @media (max-width: 760px) {
    .flow-row { grid-template-columns: 1fr; }
    .flow-arrow { transform: rotate(90deg); padding: 0.25rem 0; }
  }

  /* ===================== SYSTEMS GRID ===================== */
  .systems { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); }
  .system { display: flex; flex-direction: column; height: 100%; border-top: 2px solid var(--sys-accent); }
  .system-head { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 0.85rem; }
  .system-icon {
    width: 48px; height: 48px; display: grid; place-items: center; border-radius: var(--radius-sm);
    background: color-mix(in srgb, var(--sys-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--sys-accent) 30%, transparent);
    color: var(--sys-accent);
  }
  .system-title { font-size: 1.2rem; font-weight: 700; }
  .system-latin { font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--sys-accent); }
  .system-desc { color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; margin-bottom: 1rem; flex: 1; }
  .system-points { list-style: none; display: flex; flex-direction: column; gap: 0.4rem; margin: 0; padding: 0; }
  .system-points li { position: relative; padding-left: 1.25rem; font-size: 0.83rem; color: var(--text-muted); line-height: 1.55; }
  .system-points li::before { content: '›'; position: absolute; left: 0; top: 0; color: var(--sys-accent); font-weight: 700; }

  /* ===================== TAX ===================== */
  .tax-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
  .tax-card { display: flex; flex-direction: column; gap: 0.85rem; }
  .tax-head { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .tax-name { font-size: 1.25rem; font-weight: 700; }
  .tax-rate { font-family: var(--font-display); font-size: 0.78rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--imperium-gold); padding: 0.3rem 0.75rem; border: 1px solid var(--border-strong); border-radius: 999px; }
  .tax-desc { color: var(--text-muted); font-size: 0.92rem; line-height: 1.7; }

  /* ===================== SINKS ===================== */
  .sinks-headline { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: center; gap: 0.5rem 1rem; margin-bottom: 2.5rem; text-align: center; }
  .sinks-big { font-family: var(--font-display); font-size: clamp(2.5rem, 6vw, 4rem); font-weight: 900; line-height: 1; background: linear-gradient(135deg, #f5e1a4, var(--imperium-gold-dark)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
  .sinks-sub { color: var(--text-muted); font-size: 1rem; }
  .sinks-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
  .sink { display: flex; align-items: flex-start; gap: 0.9rem; padding: 1.25rem; }
  .sink-icon { width: 44px; height: 44px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,0.1); border: 1px solid var(--border); color: var(--imperium-gold); }
  .sink-body { min-width: 0; }
  .sink-name { font-size: 1.02rem; font-weight: 700; display: flex; align-items: baseline; gap: 0.5rem; flex-wrap: wrap; }
  .sink-count { font-family: var(--font-mono); font-size: 0.8rem; color: var(--imperium-gold); font-weight: 600; }
  .sink-ex { color: var(--text-muted); font-size: 0.82rem; line-height: 1.55; margin-top: 0.2rem; }

  /* ===================== ANTI-INFLATION ===================== */
  .anti-grid { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }
  .anti-card { display: flex; flex-direction: column; gap: 0.6rem; }
  .anti-mark { width: 40px; height: 40px; display: grid; place-items: center; border-radius: 50%; background: rgba(139,0,0,0.15); border: 1px solid rgba(139,0,0,0.4); color: var(--imperium-blood-light); font-size: 1.1rem; }
  .anti-title { font-size: 1.1rem; font-weight: 700; }
  .anti-desc { color: var(--text-muted); font-size: 0.88rem; line-height: 1.65; }

  /* ===================== EARNING GUIDE ===================== */
  .earning-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
  .earning-card { display: flex; flex-direction: column; gap: 0.5rem; border-left: 3px solid var(--earn-accent); }
  .earning-top { display: flex; align-items: center; gap: 0.75rem; }
  .earning-icon { width: 42px; height: 42px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--earn-accent) 12%, transparent); border: 1px solid color-mix(in srgb, var(--earn-accent) 30%, transparent); color: var(--earn-accent); }
  .earning-source { font-size: 1.1rem; font-weight: 700; }
  .earning-pays { font-family: var(--font-mono); font-size: 0.85rem; color: var(--earn-accent); font-weight: 600; }
  .earning-rate { color: var(--text-muted); font-size: 0.82rem; line-height: 1.55; }

  /* ===================== CTA ===================== */
  .eco-cta { text-align: center; padding: clamp(2.25rem, 5vw, 3.5rem); display: flex; flex-direction: column; align-items: center; gap: 0.85rem; }
  .eco-cta-mark { font-size: 2.5rem; color: var(--imperium-gold); }
  .eco-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
  .eco-cta p { color: var(--text-muted); max-width: 560px; line-height: 1.75; }
  .eco-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.6rem; }
`;

export default function EconomyPage() {
  return (
    <SiteLayout>
      <Styles css={CSS} />

      {/* ───────────── HEADER ───────────── */}
      <section className="eco-head">
        <Reveal>
          <span className="eyebrow">Economy</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="eco-title">
            Four currencies,<br />
            <span className="text-gradient-gold">one living empire</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="eco-lead">
            A player-driven economy where wealth flows from work — never from wallets. Four distinct
            currencies, a bank, a trade exchange, taxes, and ninety-eight sinks keep the realm stable
            and the grind sacred.
          </p>
        </Reveal>
      </section>

      {/* ───────────── CURRENCY GUIDE ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Coinage</span>
          <h2 className="eco-block-title">The four currencies of Rome</h2>
          <p className="eco-block-lead">
            Each coin is earned a different way and spent on different things. None of them can be
            bought for power.
          </p>
        </Reveal>
        <div className="currencies">
          {CURRENCIES.map((cur, i) => (
            <Reveal key={cur.key} delay={(i % 2) * 90}>
              <article
                className="card card-hover currency"
                style={{ ['--cur-accent' as string]: cur.accent } as React.CSSProperties}
              >
                <div className="currency-top">
                  <span className="currency-icon" aria-hidden>{cur.glyph}</span>
                  <div>
                    <h3 className="currency-name">{cur.name}</h3>
                    <span className="currency-epithet">{cur.epithet}</span>
                  </div>
                </div>
                <p className="currency-desc">{cur.blurb}</p>
                <div className="currency-meta">
                  <div className="currency-meta-cell">
                    <span className="currency-meta-lbl">Earned from</span>
                    <span className="currency-meta-val">{cur.source}</span>
                  </div>
                  <div className="currency-meta-cell">
                    <span className="currency-meta-lbl">Spent on</span>
                    <span className="currency-meta-val">{cur.sink}</span>
                  </div>
                </div>
                <ul className="currency-points">
                  {cur.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── CURRENCY FLOW DIAGRAM ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">How it flows</span>
          <h2 className="eco-block-title">Faucet to citizen to sink</h2>
          <p className="eco-block-lead">
            Every coin enters the world at a faucet, passes through the hands of citizens, and
            ultimately drains at a sink. That circulation is what keeps the empire solvent.
          </p>
        </Reveal>
        <Reveal>
          <div className="flow-diagram">
            <div className="flow-row">
              <div className="flow-node" style={{ ['--flow-accent' as string]: '#3e7cb1' } as React.CSSProperties}>
                <span className="flow-kind">{FLOW[0].kind}</span>
                <h3>{FLOW[0].title}</h3>
                <p>{FLOW[0].desc}</p>
              </div>
              <div className="flow-arrow" aria-hidden>→</div>
              <div className="flow-node" style={{ ['--flow-accent' as string]: '#d4af37' } as React.CSSProperties}>
                <span className="flow-kind">{FLOW[1].kind}</span>
                <h3>{FLOW[1].title}</h3>
                <p>{FLOW[1].desc}</p>
              </div>
              <div className="flow-arrow" aria-hidden>→</div>
              <div className="flow-node" style={{ ['--flow-accent' as string]: '#8b0000' } as React.CSSProperties}>
                <span className="flow-kind">{FLOW[2].kind}</span>
                <h3>{FLOW[2].title}</h3>
                <p>{FLOW[2].desc}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────────── ECONOMY SYSTEMS ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Institutions</span>
          <h2 className="eco-block-title">Systems that move the coin</h2>
          <p className="eco-block-lead">
            Four pillars structure how wealth is stored, traded, rewarded, and contracted across the
            realm.
          </p>
        </Reveal>
        <div className="systems">
          {SYSTEMS.map((sys, i) => (
            <Reveal key={sys.title} delay={(i % 2) * 80}>
              <article
                className="card card-hover system"
                style={{ ['--sys-accent' as string]: sys.accent } as React.CSSProperties}
              >
                <div className="system-head">
                  <div className="system-icon" aria-hidden>
                    <Icon name={sys.icon} size={24} />
                  </div>
                  <div>
                    <h3 className="system-title">{sys.title}</h3>
                    <span className="system-latin">{sys.latin}</span>
                  </div>
                </div>
                <p className="system-desc">{sys.desc}</p>
                <ul className="system-points">
                  {sys.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── TAX SYSTEM ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Levy</span>
          <h2 className="eco-block-title">The tax system</h2>
          <p className="eco-block-lead">
            Taxes are not punishment — they are the engine that funds legion payouts and keeps the
            economy balanced. Every denarius collected is recycled back into the realm.
          </p>
        </Reveal>
        <div className="tax-grid">
          {TAXES.map((tax, i) => (
            <Reveal key={tax.name} delay={i * 90}>
              <article className="card card-hover tax-card">
                <div className="tax-head">
                  <h3 className="tax-name">{tax.name}</h3>
                  <span className="tax-rate">{tax.rate}</span>
                </div>
                <p className="tax-desc">{tax.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── SINK CATALOG ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Drains</span>
          <h2 className="eco-block-title">The sink catalog</h2>
          <p className="eco-block-lead">
            Wealth must leave the world as surely as it enters. These drains — spanning ten
            categories — keep the economy from drowning in its own coin.
          </p>
        </Reveal>
        <Reveal>
          <div className="sinks-headline">
            <span className="sinks-big">{SINK_TOTAL}</span>
            <span className="sinks-sub">
              currency sinks across {SINK_CATEGORIES.length} categories — a few highlights below
            </span>
          </div>
        </Reveal>
        <div className="sinks-grid">
          {SINK_CATEGORIES.map((cat, i) => (
            <Reveal key={cat.name} delay={(i % 3) * 70}>
              <div className="card card-hover sink">
                <div className="sink-icon" aria-hidden>
                  <Icon name={cat.icon} size={22} />
                </div>
                <div className="sink-body">
                  <div className="sink-name">
                    {cat.name} <span className="sink-count">×{cat.count}</span>
                  </div>
                  <p className="sink-ex">{cat.examples}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── ANTI-INFLATION ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Guardrails</span>
          <h2 className="eco-block-title">Anti-inflation measures</h2>
          <p className="eco-block-lead">
            A currency is only worth what it can buy. These mechanisms defend the value of every coin
            so a denarius earned today still matters tomorrow.
          </p>
        </Reveal>
        <div className="anti-grid">
          {ANTI_INFLATION.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 80}>
              <article className="card card-hover anti-card">
                <div className="anti-mark" aria-hidden>⚖</div>
                <h3 className="anti-title">{item.title}</h3>
                <p className="anti-desc">{item.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── EARNING GUIDE ───────────── */}
      <section className="eco-section">
        <Reveal className="eco-block-head">
          <span className="eyebrow">The Hustle</span>
          <h2 className="eco-block-title">How to earn your fortune</h2>
          <p className="eco-block-lead">
            Six honest paths to wealth — each paying in its own currency, at its own pace. Mix them
            to suit your play.
          </p>
        </Reveal>
        <div className="earning-grid">
          {EARNING.map((e, i) => (
            <Reveal key={e.source} delay={(i % 3) * 70}>
              <article
                className="card card-hover earning-card"
                style={{ ['--earn-accent' as string]: e.accent } as React.CSSProperties}
              >
                <div className="earning-top">
                  <div className="earning-icon" aria-hidden>
                    <Icon name={e.icon} size={22} />
                  </div>
                  <h3 className="earning-source">{e.source}</h3>
                </div>
                <span className="earning-pays">Pays: {e.pays}</span>
                <span className="earning-rate">{e.rate}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <Reveal>
        <section className="card card-accent eco-cta">
          <div className="eco-cta-mark" aria-hidden>✦</div>
          <h2>An economy built on effort</h2>
          <p>
            The economy runs on player work — mining, trading, and competing set the prices and move
            the wealth. The store offers cosmetics and convenience perks that enhance your journey,
            while the core market stays player-driven and open to everyone.
          </p>
          <div className="eco-cta-actions">
            <Link href="/store" className="btn btn-outline">
              What&apos;s in the store
            </Link>
            <Link href="/marketplace" className="btn btn-gold">
              Visit the marketplace
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
