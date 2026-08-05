import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description:
    'Imperium MC refund policy: all purchases are final and non-refundable, chargebacks result in account termination, fraudulent or erroneous purchases must be reported within 48 hours, and Lifetime perks are not refundable if the server shuts down.',
  alternates: { canonical: '/legal/refunds' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const POLICY_POINTS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'ban',
    title: 'All Purchases Are Final & Non-Refundable',
    body: 'Every purchase in the Imperium store — supporter tiers, cosmetics, crate keys, and all other digital items — is final and non-refundable. These are digital goods delivered and usable the instant you complete checkout, so we do not offer refunds, credits, exchanges, or price adjustments under any circumstances, except where a refund is required by applicable non-waivable consumer-protection law. Please review your cart carefully before you pay.',
  },
  {
    icon: 'alert',
    title: 'Chargebacks Result in Account Termination',
    body: 'Filing a payment dispute or chargeback through your bank, card issuer, or PayPal — for any reason, including regret or misunderstanding — is a violation of these terms. Doing so will result in immediate and permanent termination of your account and loss of access to everything on it, with no refund. If something went wrong with a transaction, you must contact us on Discord first and give us the chance to resolve it before involving your payment provider.',
  },
  {
    icon: 'clock',
    title: 'Fraudulent or Erroneous Purchases — 48-Hour Window',
    body: 'If a purchase was made fraudulently (for example, an unauthorized charge on your card) or in clear error on our end (a duplicate charge or a failed delivery), contact us through Discord within 48 hours of the transaction with your order details. We will investigate and, if we confirm the charge was fraudulent or a clear technical error on our part, we will refund or credit it. Reports made after 48 hours may not be eligible. Buyer\'s remorse, changing your mind, or no longer wanting an item are not valid reasons for a refund.',
  },
  {
    icon: 'alert',
    title: 'Lifetime Perks Are NOT Refundable If the Server Shuts Down',
    body: '"Lifetime" and "permanent" perks last only as long as the Imperium MC server is operational. If the server shuts down, is sold, is transferred, or otherwise ceases to operate — for any reason — Lifetime and permanent perks end with it and are NOT refundable. You are not entitled to a refund, credit, compensation, or prorated return for any Lifetime or permanent purchase if the server closes. We will try our best to keep the server running, but we cannot guarantee it will operate indefinitely.',
  },
  {
    icon: 'ban',
    title: 'Bans Do Not Trigger Refunds',
    body: 'If your account is banned or terminated for any reason — including violations of our Terms of Service, in-game rules, or the Mojang EULA — you are not entitled to a refund for any items, perks, or currency you can no longer access. Enforcement decisions are final.',
  },
  {
    icon: 'scale',
    title: 'Where Non-Waivable Law Requires It',
    body: 'Some jurisdictions give consumers a statutory right to a refund or withdrawal that cannot be waived or contracted away — for example, certain protections for unauthorized or fraudulent transactions. Where a non-waivable legal right genuinely applies, we will honor it. Voluntary change-of-mind refunds and the EU/UK 14-day cooling-off period do NOT apply here, because you consent to immediate delivery of digital content at the time of purchase and that right lapses once delivery begins. Contact us to invoke a legal right.',
  },
  {
    icon: 'crown',
    title: 'PayNow as Merchant of Record',
    body: 'All payments on this site are processed by PayNow Services, Inc., which acts as the merchant of record and our commercial agent. Per the PayNow Platform EULA, refund requests may be submitted to PayNow within fourteen (14) days of the transaction date. PayNow reviews all refund requests in its sole discretion. If PayNow denies your request, you may escalate it to us directly via Discord. Note that PayNow retains the original transaction fees on any refund processed, and approved refunds are returned to your original payment method where possible.',
  },
];

const STEPS: { step: string; title: string; body: string }[] = [
  {
    step: '1',
    title: 'Open a Ticket',
    body: 'Join our Discord and open a billing ticket. Include your in-game name, the date of purchase, and the transaction or order ID.',
  },
  {
    step: '2',
    title: 'Describe the Issue',
    body: 'Tell us what happened within 48 hours of the transaction — a duplicate charge, a failed delivery, an unauthorized or fraudulent charge, or a clear technical error on our end. Note that change-of-mind requests are not eligible.',
  },
  {
    step: '3',
    title: 'We Investigate',
    body: 'Our staff reviews the transaction and replies, on average within 24 hours (though this is not guaranteed). We only approve a refund or credit if the charge is confirmed as fraudulent, duplicated, or a clear technical error on our end — not for change of mind. Approved refunds are processed through your original payment method where possible.',
  },
];

const LAST_UPDATED = 'August 3, 2026';

const CSS = `
.legal-head { text-align: center; max-width: 760px; margin: 0 auto 2.5rem; }
.legal-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
.legal-lead { font-size: 1.08rem; color: var(--text-muted); line-height: 1.75; }
.legal-updated { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.25rem; }
.legal-list { max-width: 860px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; }
.legal-card { padding: 1.6rem 1.85rem; }
.legal-card-head { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 0.85rem; }
.legal-card-icon {
  width: 46px; height: 46px; display: grid; place-items: center;
  border-radius: var(--radius-md); background: rgba(212, 175, 55, 0.1);
  border: 1px solid var(--border); color: var(--imperium-gold); flex-shrink: 0;
}
.legal-card h2 { font-size: 1.2rem; font-weight: 800; }
.legal-card p { color: var(--text-muted); line-height: 1.8; font-size: 0.97rem; }
.legal-card p a { color: var(--imperium-gold); text-decoration: underline; }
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
.legal-steps {
  display: grid; gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  max-width: 1080px; margin: 0 auto;
}
.legal-step { height: 100%; padding: 1.35rem 1.5rem; display: flex; flex-direction: column; gap: 0.55rem; }
.legal-step-num {
  width: 38px; height: 38px; display: grid; place-items: center;
  border-radius: 50%; background: rgba(212, 175, 55, 0.12);
  border: 1px solid var(--border); color: var(--imperium-gold);
  font-family: var(--font-display); font-weight: 800; font-size: 1rem;
}
.legal-step h3 { font-size: 1.05rem; font-weight: 700; }
.legal-step p { color: var(--text-muted); line-height: 1.7; font-size: 0.9rem; margin: 0; }
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
`;

export default function RefundsPage() {
  return (
    <SiteLayout notranslate>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            Refund <span className="text-gradient-gold">Policy</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            Imperium sells digital items that are delivered the moment you buy them. This policy
            explains that all purchases are final, how chargebacks are handled, and the limited
            circumstances in which we will review a transaction.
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
          <Icon name="coins" size={24} />
          <p>
            <strong>All purchases are final — no refunds.</strong> Every store item is a digital good
            delivered instantly, and chargebacks will result in account termination. Read this policy
            in full before you buy.
          </p>
        </div>
      </Reveal>

      <div className="legal-list">
        {POLICY_POINTS.map((p) => (
          <Reveal key={p.title}>
            <section className="card legal-card">
              <div className="legal-card-head">
                <span className="legal-card-icon" aria-hidden>
                  <Icon name={p.icon} size={22} />
                </span>
                <h2>{p.title}</h2>
              </div>
              <p>{p.body}</p>
            </section>
          </Reveal>
        ))}
      </div>

      <p className="legal-section-label" style={{ marginTop: '3rem' }}>
        How to contact us about a charge
      </p>
      <Reveal>
        <div className="legal-steps">
          {STEPS.map((s) => (
            <article key={s.step} className="card legal-step">
              <span className="legal-step-num" aria-hidden>
                {s.step}
              </span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <section className="card legal-foot">
          <h2>Need help with a purchase?</h2>
          <p>
            The fastest way to resolve any billing issue is a ticket in our Discord. Bring your order
            details and a legate will assist you.
          </p>
          <div className="legal-cta">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Open a Ticket on Discord
            </a>
            <Link href="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
