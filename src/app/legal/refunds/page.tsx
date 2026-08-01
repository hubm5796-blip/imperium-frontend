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
    'Imperium MC refund policy: all digital cosmetics sales are final, chargeback and fraud handling, how to contact for billing issues via Discord, and legal requirements by jurisdiction.',
  alternates: { canonical: '/legal/refunds' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const POLICY_POINTS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'coins',
    title: 'All Sales Are Final',
    body: 'Every item in the Imperium store is a digital cosmetic or convenience perk delivered instantly upon purchase. Because the goods are delivered and usable immediately, all sales are final and non-refundable. Please review your cart carefully before completing checkout.',
  },
  {
    icon: 'alert',
    title: 'Chargebacks & Payment Fraud',
    body: 'Opening a payment dispute or chargeback without first contacting us may be treated as fraud and can result in temporary or permanent suspension of your account and loss of access to purchased cosmetics. If something went wrong with a transaction, contact us on Discord first and we will work to resolve it.',
  },
  {
    icon: 'shield',
    title: 'Exceptions for Fraud & Errors',
    body: 'We will refund or credit duplicate charges, unauthorized transactions verified as fraudulent, and clear technical errors on our end. Report these through Discord with your transaction details and we will investigate promptly.',
  },
  {
    icon: 'scale',
    title: 'Where Law Requires It',
    body: 'Some jurisdictions give consumers a statutory right to a refund or withdrawal that cannot be waived — for example, the EU/UK 14-day cooling-off period, though this right typically lapses once digital content is delivered and you consent to immediate delivery. Where a non-waivable legal right applies, we will honor it. Contact us to invoke it.',
  },
  {
    icon: 'ban',
    title: 'Bans Do Not Trigger Refunds',
    body: 'If your account is banned for violating our Terms of Service, in-game rules, or the Mojang EULA, you are not entitled to a refund for cosmetics you can no longer access. This is set out in our EULA.',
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
    body: 'Tell us what happened — a duplicate charge, a failed delivery, a technical error, or a legal refund request under your local law.',
  },
  {
    step: '3',
    title: 'We Investigate',
    body: 'Our staff reviews the transaction and replies, usually within 24 hours. Approved refunds or credits are processed through your original payment method where possible.',
  },
];

const LAST_UPDATED = 'July 29, 2026';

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
    <SiteLayout>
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
            Imperium sells digital cosmetics that are delivered the moment you buy them. This policy
            explains when refunds apply, how chargebacks are handled, and how to reach us about a
            billing issue.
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
            <strong>Digital goods, delivered instantly.</strong> All cosmetic and convenience
            purchases are final. Refunds are limited to the exceptions below or where required by
            law.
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
