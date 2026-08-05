import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import BuyButtons from '@/components/store/BuyButtons';
import { DONOR_TIERS, PAID_DONOR_TIERS, type DonorTier } from '@/lib/gamedata';

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

function priceLabel(usd: number): string {
  return usd <= 0 ? 'Free' : `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
}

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

export function generateStaticParams() {
  return PAID_DONOR_TIERS.map((tier) => ({ tier: tier.slug }));
}

function findTier(slug: string): DonorTier | undefined {
  return PAID_DONOR_TIERS.find((t) => t.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tier: string }>;
}): Promise<Metadata> {
  const { tier: slug } = await params;
  const tier = findTier(slug);
  if (!tier) return {};
  return {
    title: `${tier.name}, Supporter Tier`,
    description: tier.tagline,
    alternates: { canonical: `/store/${tier.slug}` },
  };
}

const PERKS: {
  key: keyof Pick<DonorTier, 'cosmeticQuota' | 'monthlyAureus' | 'sellBonusPct' | 'autoSellPct' | 'xpBonusPct' | 'monthlyBoosterHours'>;
  icon: Parameters<typeof Icon>[0]['name'];
  label: string;
  format: (v: number) => string;
}[] = [
  { key: 'cosmeticQuota', icon: 'gift', label: 'Cosmetic crates / month', format: (v) => (v < 0 ? 'Unlimited' : `${v}`) },
  { key: 'monthlyAureus', icon: 'sparkles', label: 'Aureus / month', format: (v) => v.toLocaleString() },
  { key: 'sellBonusPct', icon: 'coins', label: 'NPC sell bonus', format: (v) => `+${v}%` },
  { key: 'autoSellPct', icon: 'trending-up', label: 'Auto-sell chance', format: (v) => (v > 0 ? `${v}%` : '—') },
  { key: 'xpBonusPct', icon: 'trophy', label: 'XP gain bonus', format: (v) => `+${v}%` },
  { key: 'monthlyBoosterHours', icon: 'crown', label: '2x sell booster / month', format: (v) => `${v}hr` },
];

export default async function TierDetailPage({ params }: { params: Promise<{ tier: string }> }) {
  const { tier: slug } = await params;
  const tier = findTier(slug);
  if (!tier) notFound();

  const idx = PAID_DONOR_TIERS.findIndex((t) => t.id === tier.id);
  const prevTier = idx > 0 ? PAID_DONOR_TIERS[idx - 1] : DONOR_TIERS.find((t) => t.id === 'SERVUS');
  const nextTier = idx < PAID_DONOR_TIERS.length - 1 ? PAID_DONOR_TIERS[idx + 1] : null;
  const upgradeDelta =
    prevTier && prevTier.id !== 'SERVUS' ? Math.round((tier.permanentUsd - prevTier.permanentUsd) * 100) / 100 : null;

  return (
    <SiteLayout>
      <Styles css={CSS} />

      <nav className="tier-breadcrumb">
        <Link href="/store">Store</Link>
        <span aria-hidden>/</span>
        <span>{tier.name}</span>
      </nav>

      {/* Hero */}
      <section className="tier-hero" style={{ ['--rank-color' as string]: tier.color }}>
        <Reveal className="tier-hero-art">
          {tier.emblemUrl ? (
            <img src={tier.emblemUrl} alt={`${tier.name} rank emblem`} className="tier-emblem" width={280} height={280} />
          ) : (
            <span className="tier-emblem-fallback" aria-hidden>
              {tier.icon}
            </span>
          )}
        </Reveal>
        <div className="tier-hero-body">
          <Reveal delay={80}>
            <span className="tier-eyebrow">Tier {ROMAN[tier.level]} of VII</span>
          </Reveal>
          <Reveal delay={140}>
            <h1 className="tier-title">{tier.name}</h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="tier-tagline">{tier.tagline}</p>
          </Reveal>
          <Reveal delay={260}>
            <div className="tier-price-row">
              <span className="tier-price-main">{priceLabel(tier.monthlyUsd)}<span className="tier-price-unit">/mo</span></span>
              <span className="tier-price-or">or</span>
              <span className="tier-price-main">{priceLabel(tier.permanentUsd)}<span className="tier-price-unit"> lifetime</span></span>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <BuyButtons tier={tier} />
          </Reveal>
        </div>
      </section>

      {/* Perks */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Included</span>
          <h2 className="block-title">Every {tier.name} perk</h2>
        </Reveal>
        <div className="perk-grid">
          {PERKS.map((p, i) => (
            <Reveal key={p.key} delay={i * 60} className="card perk-card">
              <span className="perk-icon" aria-hidden>
                <Icon name={p.icon} size={22} />
              </span>
              <div>
                <div className="perk-value">{p.format(tier[p.key])}</div>
                <div className="perk-label">{p.label}</div>
              </div>
            </Reveal>
          ))}
          {tier.trailId ? (
            <Reveal delay={PERKS.length * 60} className="card perk-card perk-card-trail">
              <span className="perk-icon" aria-hidden>
                <Icon name="sparkles" size={22} />
              </span>
              <div>
                <div className="perk-value">{trailName(tier.trailId)}</div>
                <div className="perk-label">Exclusive cosmetic trail</div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* Billing explainer */}
      <section className="section">
        <Reveal>
          <div className="card billing-card">
            <div className="billing-col">
              <h3>
                <Icon name="coins" size={18} /> Subscribe monthly
              </h3>
              <p>
                Billed at {priceLabel(tier.monthlyUsd)} every month. Cancel anytime from your dashboard, perks apply for as
                long as the subscription is active. Switch tiers later and pay only the prorated difference.
              </p>
            </div>
            <div className="billing-divider" aria-hidden />
            <div className="billing-col">
              <h3>
                <Icon name="crown" size={18} /> Buy lifetime
              </h3>
              <p>
                One payment of {priceLabel(tier.permanentUsd)}. The rank and its perks are yours for as long as ImperiumMC
                operates, no recurring charge, ever.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Upgrade path */}
      {upgradeDelta !== null && prevTier ? (
        <section className="section">
          <Reveal>
            <div className="card upgrade-note">
              <Icon name="trending-up" size={20} />
              <p>
                Already own <strong>{prevTier.name}</strong> for life? Upgrade straight to {tier.name} for just{' '}
                <strong>{priceLabel(upgradeDelta)}</strong>, the price difference, not the full rate. Look for the
                upgrade listing in the store or your dashboard.
              </p>
            </div>
          </Reveal>
        </section>
      ) : null}

      {/* FAQ for this tier */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Questions</span>
          <h2 className="block-title">Common questions about {tier.name}</h2>
        </Reveal>
        <div className="tier-faq">
          <Reveal className="card">
            <h3>Do these perks give me an advantage over free players?</h3>
            <p>No. All perks are cosmetic and convenience features. Sell bonuses are capped and earnable by everyone through gameplay. The server follows Mojang&apos;s Commercial Usage Guidelines strictly.</p>
          </Reveal>
          <Reveal className="card" delay={50}>
            <h3>Can I cancel my monthly subscription?</h3>
            <p>Yes. Cancel anytime from your <Link href="/dashboard/subscription">subscription page</Link> or <Link href="/dashboard/settings">settings</Link>. Cancellation stops future charges. You keep your perks until the end of the current billing period.</p>
          </Reveal>
          <Reveal className="card" delay={100}>
            <h3>What does &ldquo;Lifetime&rdquo; mean?</h3>
            <p>Lifetime means the lifetime of the Imperium MC server, not your lifetime. One payment, no recurring charge, for as long as the server operates.</p>
          </Reveal>
          <Reveal className="card" delay={150}>
            <h3>What happens if I get banned?</h3>
            <p>If your account is permanently banned for rule violations, you may lose access to all purchased items with no refund. See our <Link href="/legal/terms">Terms</Link> and <Link href="/legal/refunds">Refund Policy</Link>.</p>
          </Reveal>
          <Reveal className="card" delay={200}>
            <h3>How are payments processed?</h3>
            <p>All payments are processed by PayNow Services, Inc. as the merchant of record. PayNow handles taxes, chargebacks, and refunds. We never see your card or payment details.</p>
          </Reveal>
        </div>
      </section>

      {/* Other tiers */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Compare</span>
          <h2 className="block-title">Other tiers</h2>
        </Reveal>
        <div className="other-tiers">
          {PAID_DONOR_TIERS.filter((t) => t.id !== tier.id).map((t, i) => (
            <Reveal key={t.id} delay={i * 50}>
              <Link href={`/store/${t.slug}`} className="card card-hover other-tier-card" style={{ ['--rank-color' as string]: t.color }}>
                {t.emblemUrl ? (
                  <img src={t.emblemUrl} alt="" className="other-tier-img" width={48} height={48} />
                ) : (
                  <span className="other-tier-icon" aria-hidden>
                    {t.icon}
                  </span>
                )}
                <span className="other-tier-name">{t.name}</span>
                <span className="other-tier-price">{priceLabel(t.monthlyUsd)}/mo</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="tier-back">
          <Link href="/store" className="btn btn-outline">
            <Icon name="arrow-left" size={16} /> Back to full comparison
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}

const CSS = `
.tier-breadcrumb {
  max-width: 1100px; margin: 0 auto 1.5rem; padding: 0 1rem;
  display: flex; gap: 0.5rem; align-items: center;
  font-size: 0.85rem; color: var(--text-dim);
}
.tier-breadcrumb a { color: var(--text-muted); }
.tier-breadcrumb a:hover { color: var(--imperium-gold); }

.tier-hero {
  max-width: 1100px; margin: 0 auto 3.5rem; padding: 0 1rem;
  display: grid; gap: 2.5rem;
  grid-template-columns: minmax(180px, 280px) 1fr;
  align-items: center;
}
.tier-hero-art { position: relative; justify-self: center; }
.tier-emblem {
  width: clamp(160px, 20vw, 260px); height: clamp(160px, 20vw, 260px);
  border-radius: var(--radius-lg); object-fit: cover;
  border: 1px solid color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 45%, transparent);
  box-shadow: 0 0 70px color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 35%, transparent);
}
.tier-emblem-fallback {
  width: clamp(160px, 20vw, 260px); height: clamp(160px, 20vw, 260px);
  display: grid; place-items: center; font-size: 5rem;
  border-radius: var(--radius-lg); border: 1px solid var(--border);
  background: color-mix(in srgb, var(--rank-color, var(--imperium-gold)) 10%, transparent);
}
.tier-eyebrow {
  display: inline-block; font-size: 0.8rem; letter-spacing: 0.08em; text-transform: uppercase;
  color: var(--rank-color, var(--imperium-gold)); margin-bottom: 0.5rem;
}
.tier-title {
  font-family: var(--font-display); font-weight: 900;
  font-size: clamp(2.4rem, 6vw, 4rem); line-height: 1.02;
  color: var(--imperium-marble); margin-bottom: 0.6rem;
  text-wrap: balance;
}
.tier-tagline { color: var(--text-muted); font-size: 1.05rem; max-width: 60ch; margin-bottom: 1.25rem; }
.tier-price-row { display: flex; align-items: baseline; gap: 0.75rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
.tier-price-main { font-family: var(--font-display); font-weight: 800; font-size: 1.6rem; color: var(--rank-color, var(--imperium-gold)); }
.tier-price-unit { font-size: 0.85rem; font-weight: 500; color: var(--text-dim); }
.tier-price-or { color: var(--text-dim); font-size: 0.85rem; font-style: italic; }

.section { max-width: 1100px; margin: 0 auto 3.5rem; padding: 0 1rem; }
.block-head { margin-bottom: 1.5rem; }
.block-title { font-family: var(--font-display); font-size: clamp(1.5rem, 3vw, 2rem); font-weight: 800; color: var(--imperium-marble); }

.perk-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.perk-card { display: flex; align-items: center; gap: 0.9rem; padding: 1.15rem 1.3rem; }
.perk-icon {
  width: 42px; height: 42px; flex-shrink: 0; display: grid; place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212, 175, 55, 0.1); border: 1px solid var(--border); color: var(--imperium-gold);
}
.perk-card-trail .perk-icon { color: var(--imperium-gold-light); background: rgba(212, 175, 55, 0.18); }
.perk-value { font-family: var(--font-display); font-weight: 800; font-size: 1.15rem; color: var(--imperium-marble); }
.perk-label { font-size: 0.82rem; color: var(--text-muted); }

.billing-card { display: grid; gap: 2rem; grid-template-columns: 1fr auto 1fr; padding: 1.75rem; }
.billing-col h3 { display: flex; align-items: center; gap: 0.5rem; color: var(--imperium-gold); font-family: var(--font-display); margin-bottom: 0.6rem; }
.billing-col p { color: var(--text-muted); font-size: 0.9rem; line-height: 1.7; }
.billing-divider { width: 1px; background: var(--border); }

.upgrade-note {
  display: flex; align-items: flex-start; gap: 0.9rem; padding: 1.3rem 1.6rem;
  border: 1px solid rgba(212, 175, 55, 0.35);
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(18, 18, 18, 0.4));
  color: var(--imperium-gold);
}
.upgrade-note p { color: var(--text); font-size: 0.92rem; line-height: 1.7; margin: 0; }
.upgrade-note strong { color: var(--imperium-gold); }

.other-tiers { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); margin-bottom: 2rem; }
.other-tier-card {
  display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
  padding: 1.25rem 1rem; text-decoration: none; text-align: center;
  border-top: 2px solid var(--rank-color, var(--imperium-gold));
}
.other-tier-img { width: 44px; height: 44px; border-radius: var(--radius-sm); object-fit: cover; }
.other-tier-icon { font-size: 1.6rem; }
.other-tier-name { font-family: var(--font-display); font-weight: 700; color: var(--imperium-marble); font-size: 0.95rem; }
.other-tier-price { font-size: 0.78rem; color: var(--text-dim); }

.tier-back { display: flex; justify-content: center; }
.tier-back .btn { display: inline-flex; align-items: center; gap: 0.5rem; }

@media (max-width: 720px) {
  .tier-hero { grid-template-columns: 1fr; text-align: center; }
  .tier-hero-art { order: -1; }
  .tier-price-row { justify-content: center; }
  .billing-card { grid-template-columns: 1fr; }
  .billing-divider { width: 100%; height: 1px; }
}
`;
