import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'EULA — End User License Agreement',
  description:
    'Imperium MC store EULA: acknowledgment of Mojang\u2019s Commercial Usage Guidelines and the Minecraft EULA, cosmetic and convenience perks (no unfair competitive advantage), digital goods licensed not sold, no refunds, and loss of access if banned. Not affiliated with Mojang AB or Microsoft.',
  alternates: { canonical: '/legal/eula' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const SECTIONS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'scale',
    title: '1. Agreement & Scope',
    body: 'This End User License Agreement ("EULA") governs every purchase you make in the Imperium MC store. By buying any item you agree to this EULA, our Terms of Service, and the Minecraft EULA. If you do not agree, do not purchase from the store.',
  },
  {
    icon: 'shield',
    title: '2. Mojang EULA & Commercial Usage Guidelines',
    body: 'Imperium MC acknowledges and complies with the Minecraft End User License Agreement and Mojang Studios\' Commercial Usage Guidelines. The store offers cosmetic items and convenience perks. We frame everything we sell as cosmetic and convenience enhancements to your experience rather than as a source of unfair competitive advantage. We do not sell anything intended to provide an unfair advantage over other players in competitive play. Perks such as sell bonuses, boosters, and auto-sell are designed as convenience features that make everyday play smoother; they are balanced and capped so the core game remains open and enjoyable for every player, including those who never purchase anything. Non-paying players can earn every gameplay-affecting perk through normal play — sell bonuses are achievable through in-game progression, boosters are time-limited and available to all players during activation, and auto-sell is a quality-of-life feature that does not generate income a free player cannot also earn. The full Minecraft EULA is available at minecraft.net/eula and Mojang\'s Commercial Usage Guidelines at minecraft.net/en-us/usage-guidelines.',
  },
  {
    icon: 'crown',
    title: '3. Not Affiliated With Mojang or Microsoft',
    body: 'Imperium MC is an unofficial, third-party Minecraft server. We are not affiliated with, endorsed by, sponsored by, or connected to Mojang AB, Mojang Studios, Microsoft Corporation, or any of their related entities. "Minecraft" is a trademark of Mojang AB. All Mojang and Microsoft trademarks, logos, and brand assets remain the property of their respective owners, and any reference to them on this site or in the game is for descriptive purposes only.',
  },
  {
    icon: 'sparkles',
    title: '4. Licensed, Not Sold',
    body: 'Items in the store are digital goods licensed to you, not sold. Your purchase grants you a limited, non-exclusive, non-transferable, revocable license to use the item within Imperium MC for personal, non-commercial use. You do not receive ownership of the underlying assets, artwork, or intellectual property, which remain the property of Imperium MC and its licensors.',
  },
  {
    icon: 'crown',
    title: '5. Lifetime & Permanent Items — Server Lifetime Only',
    body: 'Items described as "Lifetime" or "permanent" are intended to last and, where applicable, carry across all eight prestige eras. However, "Lifetime" means the lifetime of the Imperium MC server, not your lifetime or any fixed term. Imperium MC is a live service. We may modify, rebalance, rework, or retire specific items, features, or the server itself as the realm evolves. If the server shuts down, is sold, or is transferred, Lifetime and permanent perks end with it and are NOT refundable. The permanence of your collection depends on the continued operation of the Service, which is not guaranteed.',
  },
  {
    icon: 'coins',
    title: '6. No Refunds for Digital Goods',
    body: 'Because store items are digital and delivered instantly, all sales are final and non-refundable, except where a refund is required by applicable non-waivable consumer-protection law. Filing a payment chargeback or dispute without first contacting us is a violation of these terms and will result in termination of your account. If you believe a fraudulent or erroneous charge occurred, contact us via Discord within 48 hours as described in our Refund Policy.',
  },
  {
    icon: 'ban',
    title: '7. Bans May Remove Access to Items',
    body: 'If your account is permanently banned or terminated for any reason — including violations of our Terms of Service, in-game rules, or the Mojang EULA — you may lose access to all purchased items with no refund. Enforcement is at the discretion of our staff and is final. Temporary suspensions typically do not remove item access for the duration of the suspension.',
  },
  {
    icon: 'alert',
    title: '8. Account & Eligibility',
    body: 'You must be authorized to make the payment and meet any age requirements in your jurisdiction. You are responsible for all purchases made on your account, including unauthorized purchases made through a compromised account. Keep your Discord and Minecraft accounts secure — we are not liable for unauthorized purchases.',
  },
  {
    icon: 'settings',
    title: '9. Changes to This EULA',
    body: 'We may update this EULA as the store evolves. Material changes will be announced in our Discord and reflected in the "last updated" date. Continued use of purchased items after changes take effect constitutes acceptance of the revised EULA.',
  },
  {
    icon: 'crown',
    title: '10. PayNow Platform EULA Also Applies',
    body: 'Because payments are processed by PayNow Services, Inc. as the merchant of record, your purchase is also subject to the PayNow Platform End User License Agreement. Under that agreement, items are licensed (not sold) on a non-transferable basis, AS-IS with no warranty, and PayNow\'s liability is capped at $50. Refund requests may be submitted to PayNow within 14 days of purchase. The full PayNow Platform EULA is linked on our PayNow Compliance page. See also our Terms of Service and Refund Policy for the complete picture.',
  },
];

const LAST_UPDATED = 'August 5, 2026';

const CSS = `
.legal-head { text-align: center; max-width: 760px; margin: 0 auto 2.5rem; }
.legal-title { font-size: clamp(2.25rem, 6vw, 3.5rem); font-weight: 900; margin-bottom: 1rem; }
.legal-lead { font-size: 1.08rem; color: var(--text-muted); line-height: 1.75; }
.legal-updated { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 1.25rem; }
.legal-toc {
  display: grid; gap: 0.7rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  max-width: 980px; margin: 0 auto 3.5rem;
}
.legal-toc a {
  display: flex; align-items: center; gap: 0.6rem;
  padding: 0.85rem 1rem; font-size: 0.9rem; color: var(--text);
  opacity: 0.8; transition: var(--transition);
}
.legal-toc a:hover { opacity: 1; color: var(--imperium-gold); transform: translateX(3px); }
.legal-toc svg { color: var(--imperium-gold); flex-shrink: 0; }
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
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
`;

export default function EulaPage() {
  return (
    <SiteLayout notranslate>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            Store <span className="text-gradient-gold">EULA</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            The End User License Agreement for the Imperium MC store. These terms cover what you
            buy, the license you receive, our compliance with Mojang&apos;s guidelines, and what
            happens if you are banned or the server closes.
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
          <Icon name="shield" size={24} />
          <p>
            <strong>Cosmetic and convenience perks, within Mojang&apos;s guidelines.</strong> The
            store offers cosmetics and convenience features that enhance your experience. We comply
            with the Minecraft EULA and Mojang&apos;s Commercial Usage Guidelines, and we are not
            affiliated with Mojang AB or Microsoft.
          </p>
        </div>
      </Reveal>

      <Reveal>
        <nav className="legal-toc" aria-label="EULA sections">
          {SECTIONS.map((s, i) => (
            <a key={i} href={`#eula-${i}`} className="card card-hover">
              <Icon name={s.icon} size={18} />
              <span>{s.title}</span>
            </a>
          ))}
        </nav>
      </Reveal>

      <div className="legal-list">
        {SECTIONS.map((s, i) => (
          <Reveal key={i}>
            <section id={`eula-${i}`} className="card legal-card">
              <div className="legal-card-head">
                <span className="legal-card-icon" aria-hidden>
                  <Icon name={s.icon} size={22} />
                </span>
                <h2>{s.title}</h2>
              </div>
              <p>{s.body}</p>
            </section>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <section className="card legal-foot">
          <h2>Billing or purchase question?</h2>
          <p>
            Open a ticket in our Discord for any store, billing, or license question. Our staff will
            help resolve it directly.
          </p>
          <div className="legal-cta">
            <a
              href={DISCORD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
            >
              Contact on Discord
            </a>
            <Link href="/store" className="btn btn-outline">
              Visit the Store
            </Link>
            <Link href="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
