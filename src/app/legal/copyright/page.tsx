import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Copyright Policy (DMCA)',
  description:
    'Imperium MC copyright policy and DMCA takedown procedure: how to report infringing content, what information to include in a notice, counter-notice procedure, and our designated copyright contact. We respect intellectual property rights.',
  alternates: { canonical: '/legal/copyright' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const SECTIONS: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'shield',
    title: 'Respect for Intellectual Property',
    body: 'Imperium MC respects the intellectual property rights of others and expects our users and contributors to do the same. We comply with the Digital Millennium Copyright Act (DMCA) and applicable copyright laws. We will respond to notices of alleged copyright infringement that meet the requirements below, and we will remove or disable access to material we determine to be infringing.',
  },
  {
    icon: 'alert',
    title: 'Filing a Copyright Takedown Notice',
    body: 'If you believe that your copyrighted work has been copied and is accessible on this website in a way that constitutes infringement, you may send a written notice to our designated copyright agent (contact details below). Your notice must include the following, as required by 17 U.S.C. § 512(c)(3): (1) your physical or electronic signature; (2) identification of the copyrighted work you claim has been infringed; (3) identification of the material that is claimed to be infringing, including its location on this site (URL); (4) your contact information — name, address, telephone number, and email; (5) a statement that you have a good-faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law; and (6) a statement, made under penalty of perjury, that the information in your notice is accurate and that you are authorized to act on behalf of the copyright owner.',
  },
  {
    icon: 'ban',
    title: 'Counter-Notice',
    body: 'If your content was removed because of a takedown notice and you believe it was removed in error or misidentification, you may submit a written counter-notice to our designated copyright agent. Your counter-notice must include: (1) your signature; (2) identification of the removed material and its former location; (3) a statement, under penalty of perjury, that you have a good-faith belief the material was removed due to mistake or misidentification; (4) your name, address, and telephone number; and (5) your consent to the jurisdiction of the Federal District Court for your judicial address (or any district in which Imperium MC may be found) and your agreement to accept service of process from the party who filed the original notice.',
  },
  {
    icon: 'alert',
    title: 'Repeat Infringers',
    body: 'We maintain a policy of terminating the accounts of users who are determined to be repeat infringers, in appropriate circumstances. We also reserve the right to remove any content or terminate any account at our discretion if we believe the user has violated this policy or the intellectual property rights of others.',
  },
  {
    icon: 'scale',
    title: 'False Claims',
    body: 'Filing a false or bad-faith DMCA notice or counter-notice can result in legal liability for damages under 17 U.S.C. § 512(f). Make sure your claim is accurate and that you are authorized to act on behalf of the copyright owner before submitting a notice.',
  },
  {
    icon: 'crown',
    title: 'Imperium MC Owned Content',
    body: 'The Imperium MC name, logo, website design, original artwork, written content, and custom game code are the property of Imperium MC. "Minecraft" is a trademark of Mojang AB; we are not affiliated with or endorsed by Mojang AB or Microsoft. All third-party trademarks and copyrighted material referenced on this site remain the property of their respective owners and are used for descriptive purposes only.',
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
.legal-contact {
  max-width: 860px; margin: 0 auto 2.5rem; padding: 1.6rem 1.85rem;
}
.legal-contact h2 { font-size: 1.2rem; font-weight: 800; margin-bottom: 0.85rem; }
.legal-contact p { color: var(--text-muted); line-height: 1.8; font-size: 0.97rem; }
.legal-contact a { color: var(--imperium-gold); text-decoration: underline; }
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
`;

export default function CopyrightPage() {
  return (
    <SiteLayout notranslate>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            Copyright Policy <span className="text-gradient-gold">(DMCA)</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            We respect intellectual property rights and respond to valid takedown requests under the
            Digital Millennium Copyright Act. This policy explains how to report infringing content
            and how to file a counter-notice if your content was removed in error.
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
            <strong>We take copyright seriously.</strong> Submitting a valid DMCA notice will result
            in prompt review and removal of the identified material if confirmed infringing.
          </p>
        </div>
      </Reveal>

      <div className="legal-list">
        {SECTIONS.map((s) => (
          <Reveal key={s.title}>
            <section className="card legal-card">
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
        <section className="card legal-contact">
          <h2>Designated Copyright Agent</h2>
          <p>
            To file a copyright takedown notice or counter-notice, contact our designated copyright
            agent. For fastest response, open a ticket on Discord with the subject{' '}
            <strong>&ldquo;DMCA Notice&rdquo;</strong> or <strong>&ldquo;DMCA Counter-Notice&rdquo;</strong>{' '}
            and include all required elements listed above. You can also email us directly:
          </p>
          <p style={{ marginTop: '0.75rem' }}>
            <strong>Email:</strong>{' '}
            <a href="mailto:legal@imperiummc.net">legal@imperiummc.net</a>
            <br />
            <strong>Discord:</strong>{' '}
            <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
              Open a ticket
            </a>
          </p>
          <p style={{ marginTop: '0.75rem', fontSize: '0.85rem' }}>
            Payments on this site are processed by PayNow Services, Inc. as merchant of record. For
            copyright concerns related to the PayNow platform itself, contact their designated
            agent: <strong>legal@paynow.gg</strong>, PayNow Services, Inc., ATTN: Copyright Agent /
            Legal Department, 1442 Pottsdale Pike #421, West Chester, PA 19380-1271.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="card legal-foot">
          <h2>Need to file a notice?</h2>
          <p>
            Gather the required information listed above and reach out. Incomplete notices may delay
            processing.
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
