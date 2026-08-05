import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description:
    'Imperium MC cookie policy: how we use cookies and similar technologies for authentication, session management, security, and analytics, what data is stored, and how to manage or disable cookies in your browser.',
  alternates: { canonical: '/legal/cookies' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const COOKIE_TYPES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'shield',
    title: 'Strictly Necessary Cookies',
    body: 'These cookies are required for the website to function. The primary example is our authentication session token, which keeps you logged in as you navigate between pages. Without it, you would need to re-enter your login code on every page load. These cookies cannot be disabled — the site does not work without them.',
  },
  {
    icon: 'settings',
    title: 'Preference Cookies',
    body: 'These remember choices you make, such as whether you last logged in with Discord or a webcode, so we can show you the right option next time. They are optional and do not affect core site functionality.',
  },
  {
    icon: 'sparkles',
    title: 'Analytics & Performance Cookies',
    body: 'If enabled, these help us understand how visitors use the site (aggregate page views, load times, error rates) so we can improve it. We do not use third-party advertising or tracking cookies, and we do not sell cookie data to anyone. Analytics data is anonymized and aggregated.',
  },
];

const MANAGEMENT: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'settings',
    title: 'Browser Controls',
    body: 'All modern browsers let you view, block, or delete cookies in their privacy settings. The exact path varies: Chrome (Settings → Privacy and security → Cookies), Firefox (Settings → Privacy & Security → Cookies), Safari (Preferences → Privacy → Cookies), and Edge (Settings → Cookies and site permissions). Blocking strictly necessary cookies will prevent you from logging in.',
  },
  {
    icon: 'alert',
    title: 'Do Not Track',
    body: 'We respect Do Not Track (DNT) signals where required by law. Because our analytics (when active) are aggregate and anonymized, DNT primarily affects any optional tracking — it does not change the strictly necessary authentication cookies required to use the site.',
  },
  {
    icon: 'ban',
    title: 'Third-Party Services',
    body: 'Some content or features embed third-party services that may set their own cookies: Discord (for the login button), and the Minecraft head/avatar image provider (crafthead.net or similar). These third parties have their own cookie and privacy policies that we do not control. PayNow, our payment processor, sets cookies during the checkout flow on their own domain.',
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
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
`;

export default function CookiePage() {
  return (
    <SiteLayout notranslate>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            Cookie <span className="text-gradient-gold">Policy</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            This policy explains the cookies and similar technologies used on the Imperium MC
            website, why we use them, and how you can control them. For details on what personal data
            we collect and how it is handled, see our{' '}
            <Link href="/legal/privacy" style={{ color: 'var(--imperium-gold)' }}>
              Privacy Policy
            </Link>
            .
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
            <strong>Essential cookies only, by default.</strong> We use cookies primarily to keep you
            logged in and the site secure. We do not run third-party advertising cookies or sell
            cookie-based data.
          </p>
        </div>
      </Reveal>

      <p className="legal-section-label">Types of cookies we use</p>
      <div className="legal-list">
        {COOKIE_TYPES.map((c) => (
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

      <p className="legal-section-label" style={{ marginTop: '3rem' }}>
        Managing cookies
      </p>
      <div className="legal-list">
        {MANAGEMENT.map((c) => (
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
          <h2>Questions about cookies?</h2>
          <p>
            If you have questions about how we use cookies or want a specific data request handled,
            reach out on Discord and we will help.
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
            <Link href="/legal/privacy" className="btn btn-outline">
              Privacy Policy
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
