import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import BuyButtons from '@/components/store/BuyButtons';
import RankCardLink from '@/components/store/RankCardLink';
import UpgradeButton from '@/components/store/UpgradeButton';
import CurrencySwitcher from '@/components/store/CurrencySwitcher';
import PriceTag from '@/components/store/PriceTag';
import {
  CRATES,
  CRATE_TIERS,
  materialGlyph,
  DONOR_TIERS,
  PAID_DONOR_TIERS,
  RANK_UPGRADES,
  AUREUS_PACKS,
} from '@/lib/gamedata';
import type { DonorTier } from '@/lib/gamedata';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Store, Supporter Tiers & Perks',
  description:
    'Support the Imperium server and unlock perks: eight supporter tiers from Servus to Imperator offering cosmetics, sell bonuses, boosters, auto-sell, and monthly Aureus, plus crate keys and the Aureus prestige coin.',
  alternates: { canonical: '/store' },
};

// The featured tier, a mid-range supporter package worth highlighting.
const FEATURED_TIER_ID = 'PATRICIAN';

/** Friendly label for a monthly cosmetic quota (-1 means unlimited). */
function quotaLabel(quota: number): string {
  return quota < 0 ? 'Unlimited' : `${quota}`;
}

/** Format a USD price, showing "Free" for 0. */
function priceLabel(usd: number): string {
  if (usd <= 0) return 'Free';
  return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
}

/** Resolve the trail name to show next to a tier (from the cosmetic defs). */
function trailName(trailId?: string): string | null {
  if (!trailId) return null;
  switch (trailId) {
    case 'donor_patrician_trail':
      return 'Patrician Trail';
    case 'donor_senator_trail':
      return 'Consul Trail';
    case 'donor_emperor_trail':
      return 'Imperator Trail';
    default:
      return trailId;
  }
}

/** Quantifiable benefits that make up a donor tier's value. */
const TIER_ROWS: {
  key: keyof Pick<DonorTier, 'monthlyUsd' | 'permanentUsd' | 'cosmeticQuota' | 'monthlyAureus' | 'sellBonusPct'> | 'trail';
  label: string;
  hint: string;
}[] = [
  { key: 'monthlyUsd', label: 'Monthly', hint: 'Recurring subscription price' },
  { key: 'permanentUsd', label: 'Lifetime', hint: 'One-time permanent unlock' },
  { key: 'cosmeticQuota', label: 'Cosmetic Crates', hint: 'Cosmetic crates granted each month' },
  { key: 'monthlyAureus', label: 'Aureus / mo', hint: 'Prestige coins granted monthly' },
  { key: 'sellBonusPct', label: 'Sell Bonus', hint: 'Bonus on NPC sell prices (capped)' },
  { key: 'trail', label: 'Trail', hint: 'Exclusive cosmetic particle trail' },
];

/** Render the value cell for a given tier + row. */
function TierCellValue({ tier, rowKey }: { tier: DonorTier; rowKey: typeof TIER_ROWS[number]['key'] }) {
  if (rowKey === 'trail') {
    const name = trailName(tier.trailId);
    return name ? (
      <span className="check" title={name}>
        {name}
      </span>
    ) : (
      <span className="dash">—</span>
    );
  }
  if (rowKey === 'cosmeticQuota') {
    const isUnlimited = tier.cosmeticQuota < 0;
    const label = quotaLabel(tier.cosmeticQuota);
    return (
      <span className={isUnlimited ? 'check' : ''} title={label}>
        {isUnlimited ? `${label} ✓` : label}
      </span>
    );
  }
  if (rowKey === 'monthlyUsd' || rowKey === 'permanentUsd') {
    const value = tier[rowKey];
    return (
      <span className={value <= 0 ? 'dash' : ''}><PriceTag usd={value} /></span>
    );
  }
  if (rowKey === 'sellBonusPct') {
    const pct = tier.sellBonusPct;
    return pct > 0 ? (
      <span className="check">+{pct}%</span>
    ) : (
      <span className="dash">—</span>
    );
  }
  if (rowKey === 'monthlyAureus') {
    return tier.monthlyAureus > 0 ? (
      <span className="check">{tier.monthlyAureus.toLocaleString()}</span>
    ) : (
      <span className="dash">—</span>
    );
  }
  return null;
}

// ── Aureus explanation ───────────────────────────────────────────────────────
const AUREUS_FACTS: { label: string; value: string }[] = [
  { label: 'Currency', value: 'Prestige Gold Coin' },
  { label: 'Earned By', value: 'Milestones, achievements & tiers' },
  { label: 'Spent On', value: 'Crate keys & rare items' },
  { label: 'Granted By', value: 'Supporter tiers (monthly)' },
];

export default function StorePage() {
  return (
    <SiteLayout>
      <Styles
        css={`
          .page-head {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 3rem;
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
          /* Promise banner */
          .promise {
            text-align: center;
            max-width: 720px;
            margin: 0 auto 4.5rem;
            padding: clamp(2rem, 5vw, 3rem);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
          }
          .promise-mark {
            font-size: 2.4rem;
            color: var(--imperium-gold);
            line-height: 1;
          }
          .promise h2 {
            font-size: clamp(1.5rem, 3vw, 2rem);
            font-weight: 900;
          }
          .promise p {
            color: var(--text-muted);
            line-height: 1.75;
            max-width: 560px;
          }
          .promise-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            margin-top: 0.5rem;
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
            max-width: 620px;
            margin: 0 auto;
            line-height: 1.7;
          }
          /* Rank comparison table */
          .rank-table-wrap {
            overflow-x: auto;
            border: 1px solid var(--border);
            border-radius: var(--radius-lg);
            background: var(--bg-card);
          }
          .rank-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            min-width: 760px;
          }
          .rank-table thead th {
            font-family: var(--font-display);
            padding: 1.25rem 0.85rem;
            text-align: center;
            vertical-align: bottom;
            border-bottom: 1px solid var(--border-strong);
            background: rgba(212, 175, 55, 0.04);
          }
          .rank-table thead th.col-perk {
            text-align: left;
            font-size: 0.78rem;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            color: var(--imperium-gold);
          }
          .rank-th {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.35rem;
          }
          .rank-th-icon { font-size: 1.6rem; line-height: 1; }
          .rank-th-name {
            font-size: 1rem;
            font-weight: 700;
            color: var(--rank-color);
          }
          .rank-th-latin {
            font-family: var(--font-mono);
            font-size: 0.72rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .rank-th-featured {
            display: inline-block;
            font-family: var(--font-body);
            font-size: 0.6rem;
            font-weight: 700;
            letter-spacing: 0.08em;
            color: var(--imperium-gold-dark);
            background: rgba(212, 175, 55, 0.12);
            border: 1px solid var(--border);
            border-radius: 999px;
            padding: 0.1rem 0.5rem;
            margin-top: 0.2rem;
          }
          .rank-table tbody td {
            padding: 0.7rem 0.85rem;
            border-bottom: 1px solid rgba(212, 175, 55, 0.06);
            text-align: center;
            font-size: 0.95rem;
          }
          .rank-table tbody td.col-perk {
            text-align: left;
            font-weight: 600;
            color: var(--text);
            font-size: 0.88rem;
          }
          .rank-table tbody tr:hover td {
            background: rgba(212, 175, 55, 0.04);
          }
          .rank-table tbody td.col-featured {
            background: rgba(212, 175, 55, 0.05);
          }
          .check { color: var(--imperium-gold); font-weight: 700; }
          .dash { color: var(--text-dim); }
          .rank-cards {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
            margin-top: 2rem;
          }
          .rank-card {
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            gap: 0.85rem;
            border-top: 3px solid var(--rank-color);
            cursor: pointer;
          }
          .rank-card-top {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .rank-card-icon {
            font-size: 1.8rem;
            width: 50px;
            height: 50px;
            display: grid;
            place-items: center;
            border-radius: var(--radius-md);
            background: rgba(212, 175, 55, 0.08);
            border: 1px solid var(--border);
            flex-shrink: 0;
          }
          .rank-card-emblem {
            width: 50px;
            height: 50px;
            border-radius: var(--radius-md);
            object-fit: cover;
            border: 1px solid color-mix(in srgb, var(--rank-color) 40%, transparent);
            flex-shrink: 0;
          }
          .rank-card-name {
            font-family: var(--font-display);
            font-size: 1.2rem;
            font-weight: 700;
            color: var(--rank-color);
          }
          .rank-card-latin {
            font-family: var(--font-mono);
            font-size: 0.72rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.06em;
          }
          .rank-card-tag {
            color: var(--text-muted);
            font-size: 0.9rem;
            line-height: 1.6;
          }
          .rank-card-perks {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
            margin-top: 0.25rem;
          }
          .rank-card-perks li {
            position: relative;
            padding-left: 1.4rem;
            font-size: 0.85rem;
            color: var(--text);
          }
          .rank-card-perks li::before {
            content: '◆';
            position: absolute;
            left: 0;
            color: var(--rank-color);
            font-size: 0.65rem;
            top: 0.25rem;
          }
          /* Rank upgrades */
          .upgrade-list {
            display: flex;
            flex-direction: column;
            gap: 0.75rem;
            margin-top: 2rem;
          }
          .upgrade-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            padding: 1rem 1.25rem;
            flex-wrap: wrap;
          }
          .upgrade-path {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            font-family: var(--font-display);
            font-size: 1.05rem;
            font-weight: 600;
          }
          .upgrade-arrow {
            color: var(--text-dim);
          }
          .upgrade-price {
            font-family: var(--font-display);
            font-size: 1.05rem;
            color: var(--imperium-gold);
            margin-left: auto;
          }
          /* Crates */
          .crate-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          }
          .crate {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 0.6rem;
            padding: 1.5rem;
            border-top: 3px solid var(--crate-color);
          }
          .crate-icon {
            font-size: 2.4rem;
            width: 64px;
            height: 64px;
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: color-mix(in srgb, var(--crate-color) 14%, transparent);
            border: 1px solid color-mix(in srgb, var(--crate-color) 40%, transparent);
          }
          .crate-tier {
            font-family: var(--font-mono);
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--crate-color);
          }
          .crate-name {
            font-family: var(--font-display);
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--imperium-gold);
          }
          .crate-key {
            margin-top: auto;
            font-family: var(--font-mono);
            font-size: 0.85rem;
            color: var(--imperium-marble);
            padding: 0.3rem 0.75rem;
            border-radius: 999px;
            border: 1px solid var(--border);
            background: rgba(212, 175, 55, 0.06);
          }
          /* Aureus */
          .aureus-grid {
            display: grid;
            gap: 1.5rem;
            grid-template-columns: 1.1fr 1fr;
            align-items: center;
          }
          @media (max-width: 820px) {
            .aureus-grid { grid-template-columns: 1fr; }
          }
          .aureus-hero {
            text-align: center;
            padding: 2.5rem 1.75rem;
          }
          .aureus-glyph {
            font-size: 4rem;
            color: var(--imperium-gold);
            line-height: 1;
            text-shadow: 0 0 30px rgba(212, 175, 55, 0.5);
          }
          .aureus-name {
            font-family: var(--font-display);
            font-size: 1.6rem;
            font-weight: 800;
            color: var(--imperium-gold);
            margin-top: 0.75rem;
          }
          .aureus-tag {
            color: var(--text-muted);
            font-size: 0.92rem;
            margin-top: 0.5rem;
            line-height: 1.65;
          }
          .aureus-facts {
            display: grid;
            gap: 0.75rem;
          }
          .aureus-fact {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            gap: 1rem;
            padding: 0.85rem 1.1rem;
            border-bottom: 1px solid rgba(212, 175, 55, 0.08);
          }
          .aureus-fact:last-child { border-bottom: none; }
          .aureus-fact-label {
            font-size: 0.78rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-muted);
          }
          .aureus-fact-value {
            font-family: var(--font-mono);
            color: var(--imperium-gold-light);
            font-size: 0.92rem;
            text-align: right;
          }
          /* Buy Aureus */
          .aureus-pack-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
            margin-top: 2rem;
          }
          .aureus-pack {
            display: flex;
            flex-direction: column;
            gap: 0.9rem;
            padding: 1.4rem;
          }
          .aureus-pack-price {
            font-family: var(--font-display);
            font-size: 1.4rem;
            font-weight: 800;
            color: var(--imperium-gold);
          }
          .aureus-pack-breakdown {
            display: flex;
            flex-direction: column;
            gap: 0.4rem;
            padding-top: 0.6rem;
            border-top: 1px solid var(--border);
          }
          .aureus-pack-row {
            display: flex;
            justify-content: space-between;
            font-size: 0.85rem;
            color: var(--text-muted);
          }
          .aureus-pack-bonus {
            color: #7df9c0;
          }
          .aureus-pack-total {
            margin-top: 0.2rem;
            padding-top: 0.5rem;
            border-top: 1px dashed var(--border);
            font-weight: 700;
            color: var(--text);
            font-size: 0.95rem;
          }
          /* CTA */
          .store-legal {
            max-width: 1080px;
            margin: 0 auto;
            padding: 0 1.5rem 1rem;
          }
          .store-legal-grid {
            display: grid;
            gap: 1.25rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
          }
          .store-legal-item {
            padding: 1.2rem 1.35rem;
            border: 1px solid var(--border);
            border-radius: var(--radius-lg, 12px);
            background: var(--bg-card);
          }
          .store-legal-item h3 {
            font-size: 0.9rem;
            font-weight: 700;
            color: var(--imperium-gold);
            margin-bottom: 0.5rem;
          }
          .store-legal-item p {
            font-size: 0.82rem;
            color: var(--text-muted);
            line-height: 1.6;
            margin: 0;
          }
          .store-legal-item a {
            color: var(--imperium-gold);
            text-decoration: underline;
          }
          .cta {
            text-align: center;
            padding: clamp(2rem, 5vw, 3.25rem);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.75rem;
          }
          .cta h2 {
            font-size: clamp(1.5rem, 3vw, 2rem);
            font-weight: 900;
          }
          .cta p {
            color: var(--text-muted);
            max-width: 460px;
          }
          .cta-actions {
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            justify-content: center;
            margin-top: 0.75rem;
          }
        `}
      />

      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Store</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            Support the server, <span className="text-gradient-gold">unlock perks</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            Back the empire and enhance your experience. The eight supporter tiers below (Servus
            through Imperator) offer cosmetics, sell bonuses, boosters, auto-sell, and monthly Aureus —
            perks that make the grind smoother and help fund development.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
            <CurrencySwitcher />
          </div>
        </Reveal>
      </section>

      {/* Promise banner */}
      <Reveal>
        <section className="card promise">
          <div className="promise-mark" aria-hidden>
            ✦
          </div>
          <h2>Supporter perks that enhance your journey</h2>
          <p>
            Every tier bundles cosmetics, sell bonuses, boosters, auto-sell, and monthly Aureus to
            make the climb smoother. Your support funds the server&apos;s development and keeps the
            empire running.
          </p>
          <span className="promise-pill">
            <span className="pill pill-gold">Cosmetic &amp; Convenience Perks</span>
            <span className="pill pill-dim">No Pay-to-Win</span>
            <span className="pill pill-dim">Funds Development</span>
          </span>
        </section>
      </Reveal>

      {/* Donor tier comparison */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Supporter Tiers</span>
          <h2 className="block-title">Eight tiers of patronage</h2>
          <p className="block-sub">
            Each tier bundles cosmetic flair with convenience perks that enhance your experience.
            Compare the real, quantifiable benefits below, from the free Servus tier to the gilded
            Imperator, including sell bonuses, boosters, auto-sell, and monthly Aureus.
          </p>
        </Reveal>

        {/* Comparison table */}
        <Reveal>
          <div className="rank-table-wrap">
            <table className="rank-table">
              <thead>
                <tr>
                  <th className="col-perk">Benefit</th>
                  {DONOR_TIERS.map((tier) => {
                    const featured = tier.id === FEATURED_TIER_ID;
                    return (
                      <th
                        key={tier.id}
                        style={{ ['--rank-color' as string]: tier.color }}
                        className={featured ? 'col-featured' : ''}
                      >
                        <div className="rank-th">
                          <span className="rank-th-icon" aria-hidden>
                            {tier.icon}
                          </span>
                          <span className="rank-th-name">{tier.name}</span>
                          <span className="rank-th-latin">Tier {tier.level}</span>
                          {featured ? <span className="rank-th-featured">Most Loved</span> : null}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {TIER_ROWS.map((row) => (
                  <tr key={row.key}>
                    <td className="col-perk" title={row.hint}>
                      {row.label}
                    </td>
                    {DONOR_TIERS.map((tier) => {
                      const featured = tier.id === FEATURED_TIER_ID;
                      return (
                        <td key={tier.id} className={featured ? 'col-featured' : ''}>
                          <TierCellValue tier={tier} rowKey={row.key} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Tier cards */}
        <div className="rank-cards">
          {PAID_DONOR_TIERS.map((tier, i) => {
            const featured = tier.id === FEATURED_TIER_ID;
            return (
              <Reveal key={tier.id} delay={(i % 3) * 70}>
                <RankCardLink
                  href={tier.slug ? `/store/${tier.slug}` : '#'}
                  className="card card-hover rank-card"
                  style={{ ['--rank-color' as string]: tier.color }}
                >
                  <div className="rank-card-top">
                    {tier.emblemUrl ? (
                      <img src={tier.emblemUrl} alt="" className="rank-card-emblem" width={56} height={56} />
                    ) : (
                      <span className="rank-card-icon" aria-hidden>
                        {tier.icon}
                      </span>
                    )}
                    <div>
                      <div className="rank-card-name">
                        {tier.name}
                        {featured ? ' ★' : ''}
                      </div>
                      <div className="rank-card-latin">
                        <PriceTag usd={tier.monthlyUsd} />/mo · <PriceTag usd={tier.permanentUsd} /> lifetime
                      </div>
                    </div>
                  </div>
                  <p className="rank-card-tag">{tier.tagline}</p>
                  <ul className="rank-card-perks">
                    <li>{quotaLabel(tier.cosmeticQuota)} cosmetic crates / month</li>
                    <li>{tier.monthlyAureus.toLocaleString()} Aureus / month</li>
                    <li>+{tier.sellBonusPct}% sell bonus</li>
                    {tier.trailId ? <li>{trailName(tier.trailId)} unlocked</li> : null}
                  </ul>
                  <BuyButtons tier={tier} />
                </RankCardLink>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Lifetime rank upgrades */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Already a Supporter?</span>
          <h2 className="block-title">Upgrade your lifetime rank</h2>
          <p className="block-sub">
            If you already own a lifetime tier, pay only the difference to move up to the next one
            &mdash; no need to buy the higher tier from scratch.
          </p>
        </Reveal>
        <div className="upgrade-list">
          {RANK_UPGRADES.map((up) => {
            const from = DONOR_TIERS.find((t) => t.id === up.fromId);
            const to = DONOR_TIERS.find((t) => t.id === up.toId);
            if (!from || !to) return null;
            return (
              <Reveal key={up.paynowProductId}>
                <div className="upgrade-row card">
                  <div className="upgrade-path">
                    <span className="upgrade-tier" style={{ color: from.color }}>{from.name}</span>
                    <span className="upgrade-arrow" aria-hidden>→</span>
                    <span className="upgrade-tier" style={{ color: to.color }}>{to.name}</span>
                  </div>
                  <span className="upgrade-price"><PriceTag usd={up.priceUsd} /></span>
                  <UpgradeButton
                    productId={up.paynowProductId}
                    tierId={to.id}
                    tierName={`${from.name} → ${to.name} Upgrade`}
                    priceUsd={up.priceUsd}
                    kind="lifetime"
                    icon={to.icon}
                    color={to.color}
                    label="Upgrade"
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Crate keys */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Crates</span>
          <h2 className="block-title">Keys to the reliquary</h2>
          <p className="block-sub">
            Seven tiers of chest, each opened with Aureus keys earned in-game or through supporter
            tiers. The rewards inside are currencies and items that help your progression.
          </p>
        </Reveal>
        <div className="crate-grid">
          {CRATES.map((crate, i) => {
            const tier = CRATE_TIERS[crate.tier];
            return (
              <Reveal key={crate.id} delay={(i % 4) * 70}>
                <article
                  className="card card-hover crate"
                  style={{ ['--crate-color' as string]: tier.color }}
                >
                  <span className="crate-icon" aria-hidden>
                    {materialGlyph(crate.icon)}
                  </span>
                  <span className="crate-tier">{tier.label}</span>
                  <span className="crate-name">{crate.name}</span>
                  <span className="crate-key">{crate.keyCost} Aureus / key</span>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Aureus */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">The Prestige Coin</span>
          <h2 className="block-title">What is Aureus?</h2>
          <p className="block-sub">
            Aureus is the prestige gold coin of the empire, earned through milestones and
            achievements, granted monthly by supporter tiers, and spent on crate keys and rare
            cosmetics.
          </p>
        </Reveal>
        <div className="aureus-grid">
          <Reveal>
            <div className="card aureus-hero">
              <div className="aureus-glyph" aria-hidden>
                ✦
              </div>
              <div className="aureus-name">Aureus</div>
              <p className="aureus-tag">
                The coin of accomplishment. Every Aureus in your vault is proof of a milestone
                reached — a permanent record of effort, not expenditure.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card">
              {AUREUS_FACTS.map((f) => (
                <div key={f.label} className="aureus-fact">
                  <span className="aureus-fact-label">{f.label}</span>
                  <span className="aureus-fact-value">{f.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Buy Aureus */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Buy Aureus</span>
          <h2 className="block-title">Top up your prestige coin</h2>
          <p className="block-sub">
            $1 = 100 Aureus. Bigger packs include a bulk bonus on top of the base amount.
          </p>
        </Reveal>
        <div className="aureus-pack-grid">
          {AUREUS_PACKS.map((pack, i) => (
            <Reveal key={pack.paynowProductId} delay={(i % 5) * 60}>
              <div className="card aureus-pack">
                <div className="aureus-pack-price">
                  <PriceTag usd={pack.priceUsd} />
                </div>
                <div className="aureus-pack-breakdown">
                  <div className="aureus-pack-row">
                    <span>Base</span>
                    <span>{pack.baseAureus.toLocaleString()}</span>
                  </div>
                  {pack.bonusPct > 0 ? (
                    <div className="aureus-pack-row aureus-pack-bonus">
                      <span>Bonus (+{pack.bonusPct}%)</span>
                      <span>+{pack.bonusAureus.toLocaleString()}</span>
                    </div>
                  ) : null}
                  <div className="aureus-pack-row aureus-pack-total">
                    <span>Total</span>
                    <span>{pack.totalAureus.toLocaleString()} Aureus</span>
                  </div>
                </div>
                <UpgradeButton
                  productId={pack.paynowProductId}
                  tierId={`aureus-${pack.totalAureus}`}
                  tierName={`${pack.baseAureus.toLocaleString()} Aureus`}
                  priceUsd={pack.priceUsd}
                  kind="currency"
                  label="Buy"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Store legal disclosures */}
      <Reveal>
        <section className="store-legal">
          <div className="store-legal-grid">
            <div className="store-legal-item">
              <h3>Payments &amp; Taxes</h3>
              <p>
                All payments are processed by <strong>PayNow Services, Inc.</strong> as the merchant
                of record, acting on our behalf. PayNow handles payment processing, global tax
                calculation and remittance, and chargeback disputes. See our{' '}
                <Link href="/legal/paynow">PayNow Compliance</Link> page for the full agreements.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>No Refunds</h3>
              <p>
                All purchases are final and non-refundable, these are digital goods delivered
                instantly. Chargebacks result in account termination. See our{' '}
                <Link href="/legal/refunds">Refund Policy</Link> for details.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>18+ Only</h3>
              <p>
                You must be 18 or older to purchase. By checking out, you confirm you are of legal
                age and agree to our <Link href="/legal/terms">Terms</Link>,{' '}
                <Link href="/legal/eula">EULA</Link>, and{' '}
                <Link href="/legal/refunds">Refund Policy</Link>.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>Subscriptions Auto-Renew</h3>
              <p>
                Monthly subscriptions automatically renew each month until you cancel. Cancel anytime
                from your{' '}
                <Link href="/dashboard/subscription">dashboard</Link>, cancellation stops future
                charges but does not refund the current period. You will not be charged again after
                cancelling.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>Minecraft EULA</h3>
              <p>
                We comply with Mojang&apos;s{' '}
                <a href="https://www.minecraft.net/en-us/eula" target="_blank" rel="noopener noreferrer">
                  EULA
                </a>{' '}
                and Commercial Usage Guidelines. Perks are cosmetic and convenience features, not
                pay-to-win. Not affiliated with Mojang AB or Microsoft.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>EU Consumer Rights</h3>
              <p>
                EU/UK consumers have a 14-day withdrawal right, but by purchasing you consent to
                immediate delivery of digital content, which causes that right to lapse once delivery
                begins. Refund requests can be submitted to PayNow within 14 days; see our{' '}
                <Link href="/legal/refunds">Refund Policy</Link>.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>Payment Methods &amp; Processing Times</h3>
              <p>
                PayNow supports 120+ payment methods worldwide, including major credit and debit
                cards, digital wallets like Apple Pay and Google Pay, PayPal, buy-now-pay-later
                options, bank transfers, and cryptocurrency. <strong>Most payment methods process
                instantly</strong>, and your perks are delivered automatically within seconds of
                confirmation. A small number of options may take longer to confirm, from minutes
                up to a few hours. Either way, you&apos;ll receive your items as soon as PayNow
                confirms the payment, no manual action needed from you or our staff.
              </p>
            </div>
            <div className="store-legal-item">
              <h3>Automatic Delivery</h3>
              <p>
                All purchases are delivered automatically. When PayNow confirms your payment, the
                purchased rank and perks are applied to your Minecraft account instantly through
                PayNow&apos;s product command system. You will see a confirmation message in-game.
                If you don&apos;t receive your items within 10 minutes of payment confirmation,
                open a <Link href="/support/tickets">support ticket</Link> and we will resolve it
                promptly.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
        <section className="card cta">
          <h2>Questions before you buy?</h2>
          <p>
            All supporter tiers, crate keys, and the full perk list live above. If anything&apos;s
            unclear or you hit an issue at checkout, our staff are a message away in Discord.
          </p>
          <div className="cta-actions">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Join the Discord
            </a>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
