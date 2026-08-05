import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';

export const metadata: Metadata = {
  title: 'PayNow Compliance & Agreements',
  description:
    'Imperium MC store is powered by PayNow Services, Inc. as merchant of record. This page links to all applicable PayNow agreements and explains our compliance with the Creator Agreement, Buyer Agreement, Platform EULA, Copyright Policy, and Responsible Disclosure Policy.',
  alternates: { canonical: '/legal/paynow' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const AGREEMENTS: {
  icon: IconName;
  title: string;
  url: string;
  summary: string;
}[] = [
  {
    icon: 'scale',
    title: 'PayNow Terms of Use',
    url: 'https://paynow.gg/legal/terms-of-use',
    summary:
      'The master terms governing use of paynow.gg and the PayNow platform. Contains the mandatory arbitration provision, limitation of liability, and the 18+ age requirement that we enforce at checkout.',
  },
  {
    icon: 'crown',
    title: 'PayNow Creator Agreement',
    url: 'https://paynow.gg/legal/creator-agreement',
    summary:
      'Governs our role as a Creator (store operator) on the PayNow platform. We comply with all obligations: accurate product descriptions, prohibited-conduct rules, content standards, deliverable fulfillment via webhook, and the requirement to disclose that PayNow is the merchant of record for every transaction.',
  },
  {
    icon: 'shield',
    title: 'PayNow Buyer Agreement',
    url: 'https://paynow.gg/legal/buyer-agreement',
    summary:
      'Governs the relationship between buyers and PayNow as the merchant of record. Buyers enter a legally binding contract to pay when purchasing. Refund requests are reviewed by PayNow, and chargebacks or non-payment result in account suspension.',
  },
  {
    icon: 'sparkles',
    title: 'PayNow Platform End User License Agreement (EULA)',
    url: 'https://paynow.gg/legal/platform-eula',
    summary:
      'Licenses digital items to buyers on a non-transferable basis. Items are licensed, not sold. Covers the 14-day refund request window, AS-IS warranty disclaimer, $50 liability cap, and Pennsylvania governing law. Our store items are subject to this EULA in addition to our own EULA.',
  },
  {
    icon: 'alert',
    title: 'PayNow Copyright Policy',
    url: 'https://paynow.gg/legal/copyright-policy',
    summary:
      'The DMCA takedown procedure for the PayNow ecosystem. We maintain our own Copyright Policy for Imperium MC content; for platform-level concerns, PayNow\u2019s designated copyright agent handles notices.',
  },
  {
    icon: 'shield',
    title: 'PayNow Responsible Disclosure Policy',
    url: 'https://paynow.gg/legal/responsible-disclosure-policy',
    summary:
      'Outlines how security researchers can responsibly report vulnerabilities in the PayNow platform. If you find a security issue in Imperium MC\u2019s own systems, report it to us via Discord; for PayNow platform vulnerabilities, follow their responsible disclosure process.',
  },
  {
    icon: 'shield',
    title: 'PayNow Privacy Policy',
    url: 'https://paynow.gg/privacy-policy',
    summary:
      'How PayNow handles personal data collected during the payment and checkout process. Our own Privacy Policy covers data we collect directly (Discord ID, Minecraft UUID, gameplay stats); PayNow\u2019s covers payment data on their domain.',
  },
];

const COMPLIANCE: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'crown',
    title: 'Merchant of Record Disclosure',
    body: 'As required by the PayNow Creator Agreement, we disclose on every store page and at checkout that PayNow Services, Inc. is the merchant of record for all transactions on this site and acts on our behalf as our commercial agent for payment processing.',
  },
  {
    icon: 'shield',
    title: 'Buyer-Facing Terms Display',
    body: 'We display and link PayNow\u2019s buyer-facing terms (Terms of Use, Buyer Agreement, Platform EULA) alongside our own terms so that buyers can review all applicable agreements before purchasing. The footer of every page links to the PayNow Terms of Use.',
  },
  {
    icon: 'alert',
    title: 'Virtual Items Only',
    body: 'In compliance with the Creator Agreement, we list only virtual, in-game digital items. No physical items are sold. All listed items are original to Imperium MC or properly licensed, and do not infringe on third-party intellectual property rights.',
  },
  {
    icon: 'settings',
    title: 'Deliverable Fulfillment',
    body: 'Purchases are fulfilled automatically — PayNow\u2019s product commands run in-game delivery commands on our Minecraft server at checkout to grant the purchased rank, and PayNow webhooks keep our subscription cache in sync for renewals and cancellations. If delivery fails, buyers can report it via Discord or through PayNow\u2019s refund request process within the 14-day window.',
  },
  {
    icon: 'scale',
    title: 'No Prohibited Content',
    body: 'All store content complies with PayNow\u2019s Content Standards. We do not post defamatory, obscene, abusive, harassing, or deceptive material. Nothing infringes on third-party IP, privacy, or publicity rights. We do not run unauthorized contests, sweepstakes, or deceptive promotions.',
  },
  {
    icon: 'coins',
    title: 'Tax Compliance',
    body: 'PayNow handles global tax calculation, collection, and remittance as the merchant of record. We provide accurate product descriptions and category information so PayNow can calculate the correct taxes for each buyer\u2019s jurisdiction.',
  },
];

const LAST_UPDATED = 'August 3, 2026';

const CSS = `
.legal-head { text-align: center; max-width: 760px; margin: 0 auto 2.5rem; }
.legal-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
.legal-lead { font-size: 1.08rem; color: var(--text-muted); line-height: 1.75; }
.legal-updated { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.25rem; }
.legal-callout {
  max-width: 860px; margin: 0 auto 2.5rem; padding: 1.4rem 1.75rem;
  display: flex; align-items: flex-start; gap: 0.9rem;
  border: 1px solid rgba(212, 175, 55, 0.35);
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.08), rgba(18, 18, 18, 0.4));
}
.legal-callout svg { color: var(--imperium-gold); flex-shrink: 0; margin-top: 0.15rem; }
.legal-callout p { color: var(--text); line-height: 1.7; font-size: 0.97rem; margin: 0; }
.legal-callout strong { color: var(--imperium-gold); }
.legal-section-label {
  max-width: 860px; margin: 0.5rem auto 1.25rem; text-align: center;
  font-family: var(--font-display); font-size: clamp(1.3rem, 3vw, 1.7rem); font-weight: 800;
}
.legal-grid {
  display: grid; gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  max-width: 1080px; margin: 0 auto;
}
.legal-link-card { padding: 1.35rem 1.5rem; display: flex; flex-direction: column; gap: 0.55rem; }
.legal-link-card-head { display: flex; align-items: center; gap: 0.65rem; }
.legal-link-card-head svg { color: var(--imperium-gold); flex-shrink: 0; }
.legal-link-card h3 { font-size: 1.02rem; font-weight: 700; }
.legal-link-card p { color: var(--text-muted); line-height: 1.65; font-size: 0.85rem; margin: 0; }
.legal-link-card a.arrow { color: var(--imperium-gold); font-size: 0.8rem; font-weight: 600; margin-top: auto; text-decoration: none; }
.legal-list { max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; }
.legal-card { padding: 1.6rem 1.85rem; }
.legal-card-head { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 0.85rem; }
.legal-card-icon {
  width: 46px; height: 46px; display: grid; place-items: center;
  border-radius: var(--radius-md); background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--border); color: var(--imperium-gold); flex-shrink: 0;
}
.legal-card h2 { font-size: 1.15rem; font-weight: 800; }
.legal-card p { color: var(--text-muted); line-height: 1.8; font-size: 0.95rem; }
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
`;

export default function PayNowCompliancePage() {
  return (
    <SiteLayout notranslate>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            PayNow <span className="text-gradient-gold">Compliance</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            The Imperium MC store is powered by PayNow Services, Inc., which acts as the merchant of
            record for every transaction. This page links to all applicable PayNow agreements and
            explains how we comply with each.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <span className="legal-updated">
            <span className="chip">Last updated {LAST_UPDATED}</span>
          </span>
        </Reveal>
      </section>

      <Reveal>
        <div className="legal-callout">
          <Icon name="crown" size={24} />
          <p>
            <strong>PayNow Services, Inc. is the merchant of record.</strong> All payments on this
            site are processed by PayNow on our behalf. PayNow handles tax calculation, payment
            processing, chargeback disputes, and refund reviews. We deliver the digital items.
          </p>
        </div>
      </Reveal>

      <p className="legal-section-label">PayNow agreements that apply to your purchase</p>
      <Reveal>
        <div className="legal-grid">
          {AGREEMENTS.map((a) => (
            <article key={a.title} className="card legal-link-card">
              <div className="legal-link-card-head">
                <Icon name={a.icon} size={20} />
                <h3>{a.title}</h3>
              </div>
              <p>{a.summary}</p>
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="arrow"
              >
                Read on paynow.gg →
              </a>
            </article>
          ))}
        </div>
      </Reveal>

      <p className="legal-section-label" style={{ marginTop: '3rem' }}>
        How we comply with each
      </p>
      <div className="legal-list">
        {COMPLIANCE.map((c) => (
          <Reveal key={c.title}>
            <section className="card legal-card">
              <div className="legal-card-head">
                <span className="legal-card-icon" aria-hidden>
                  <Icon name={c.icon} size={22} />
                </span>
                <h2>{c.title}</h2>
              </div>
              <p>{c.body}</p>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <section className="card legal-foot">
          <h2>Questions about our store?</h2>
          <p>
            For purchase, billing, or compliance questions, open a ticket on Discord. For PayNow
            platform questions, contact PayNow support directly.
          </p>
          <div className="legal-cta">
            <Link href="/legal/terms" className="btn btn-outline">
              Our Terms
            </Link>
            <Link href="/legal/refunds" className="btn btn-outline">
              Refund Policy
            </Link>
            <Link href="/legal/eula" className="btn btn-outline">
              Our EULA
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
