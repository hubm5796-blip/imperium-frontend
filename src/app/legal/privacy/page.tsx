import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How Imperium MC collects, uses, and protects your data: Discord ID, Minecraft UUID, gameplay stats and leaderboards, IP for moderation, cookies for auth, data retention, and how to request access or deletion.',
  alternates: { canonical: '/legal/privacy' },
};

type IconName = Parameters<typeof Icon>[0]['name'];

const COLLECTED: { icon: IconName; label: string; desc: string }[] = [
  {
    icon: 'message',
    label: 'Discord ID',
    desc: 'When you link your account, we store your Discord user ID to enable login, role sync, and cross-platform chat. We do not store your Discord password.',
  },
  {
    icon: 'pickaxe',
    label: 'Minecraft UUID',
    desc: 'Your Minecraft UUID uniquely identifies you in-game and ties your progress, cosmetics, and rank to your profile. We never store your Microsoft or Mojang password.',
  },
  {
    icon: 'activity',
    label: 'Gameplay Stats',
    desc: 'Blocks mined, ranks, prestige level, PvP results, currency balances, quest progress, and other gameplay data — used for progression, leaderboards, and your dashboard.',
  },
  {
    icon: 'lock',
    label: 'IP Address',
    desc: 'IP addresses are logged for a limited time solely for moderation, anti-cheat, ban evasion prevention, and security. We do not use them to track or profile you commercially.',
  },
];

const USES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: 'crosshair',
    title: 'Running the Game',
    body: 'Your UUID and gameplay stats power progression, rank unlocks, currency balances, cosmetics, and everything that makes Imperium work session to session.',
  },
  {
    icon: 'trophy',
    title: 'Leaderboards & Stats',
    body: 'Aggregate stats — blocks mined, kill/death ratios, prestige, economy activity — appear on public leaderboards and your personal dashboard.',
  },
  {
    icon: 'shield',
    title: 'Moderation & Security',
    body: 'IP logs and behavior signals help our staff detect cheating, ban evasion, and abuse so the community stays fair and welcoming.',
  },
  {
    icon: 'mail',
    title: 'Service Messages',
    body: 'If you subscribe to the newsletter, we use your email to send roadmap reveals and updates. You can unsubscribe at any time, and we never sell your data.',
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
.legal-card p a, .legal-card li a { color: var(--imperium-gold); text-decoration: underline; }
.legal-sub { color: var(--imperium-gold); font-weight: 700; font-size: 0.92rem; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.6rem; }
.legal-grid {
  display: grid; gap: 1.25rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  max-width: 1100px; margin: 0 auto 0.5rem;
}
.legal-pill {
  height: 100%; padding: 1.35rem 1.5rem; display: flex; flex-direction: column; gap: 0.5rem;
}
.legal-pill-head { display: flex; align-items: center; gap: 0.65rem; }
.legal-pill-head svg { color: var(--imperium-gold); }
.legal-pill-label { font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); font-size: 1rem; }
.legal-pill p { color: var(--text-muted); line-height: 1.7; font-size: 0.9rem; margin: 0; }
.legal-foot {
  max-width: 860px; margin: 2.5rem auto 0; text-align: center;
  padding: clamp(2rem, 5vw, 2.75rem); display: flex; flex-direction: column;
  align-items: center; gap: 0.85rem;
}
.legal-foot h2 { font-size: clamp(1.4rem, 3vw, 1.9rem); font-weight: 900; }
.legal-foot p { color: var(--text-muted); line-height: 1.75; max-width: 560px; }
.legal-cta { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: 0.4rem; }
.legal-section-label {
  max-width: 860px; margin: 0 auto 1.25rem; text-align: center;
  font-family: var(--font-display); font-size: clamp(1.3rem, 3vw, 1.7rem); font-weight: 800;
}
`;

export default function PrivacyPage() {
  return (
    <SiteLayout>
      <Styles css={CSS} />

      <section className="legal-head">
        <Reveal>
          <span className="eyebrow">Legal</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="legal-title">
            Privacy <span className="text-gradient-gold">Policy</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="legal-lead">
            Imperium MC collects only what we need to run the game, power leaderboards, keep the
            community safe, and let you log in. This policy explains what we collect, why, and the
            control you have over it.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <span className="legal-updated">
            <span className="chip">Last updated {LAST_UPDATED}</span>
          </span>
        </Reveal>
      </section>

      {/* What we collect */}
      <p className="legal-section-label">What we collect</p>
      <Reveal>
        <div className="legal-grid">
          {COLLECTED.map((c) => (
            <article key={c.label} className="card legal-pill">
              <div className="legal-pill-head">
                <Icon name={c.icon} size={20} />
                <span className="legal-pill-label">{c.label}</span>
              </div>
              <p>{c.desc}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <div style={{ height: '2.5rem' }} />

      {/* How we use it */}
      <div className="legal-list">
        <Reveal>
          <section className="card legal-card">
            <div className="legal-card-head">
              <span className="legal-card-icon" aria-hidden>
                <Icon name="settings" size={22} />
              </span>
              <h2>How we use your data</h2>
            </div>
            <p className="legal-sub">Purposes</p>
            <div className="legal-grid" style={{ margin: 0 }}>
              {USES.map((u) => (
                <article key={u.title} className="card legal-pill">
                  <div className="legal-pill-head">
                    <Icon name={u.icon} size={20} />
                    <span className="legal-pill-label">{u.title}</span>
                  </div>
                  <p>{u.body}</p>
                </article>
              ))}
            </div>
            <p style={{ marginTop: '1.1rem' }}>
              We do not sell your personal data, ever. We never share it with third parties for
              advertising. Data is shared only with the service providers we rely on to operate
              (hosting, payments, Discord) and only as needed to run those functions.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="card legal-card">
            <div className="legal-card-head">
              <span className="legal-card-icon" aria-hidden>
                <Icon name="clock" size={22} />
              </span>
              <h2>Data retention</h2>
            </div>
            <p>
              We keep gameplay and account data for as long as your account is active so your
              progress, cosmetics, and rank persist. IP address logs are kept only for the limited
              moderation window needed to detect cheating and ban evasion, then deleted. If you
              request account deletion, we remove your personal data except where we are required to
              retain it for fraud prevention or legal compliance.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="card legal-card">
            <div className="legal-card-head">
              <span className="legal-card-icon" aria-hidden>
                <Icon name="lock" size={22} />
              </span>
              <h2>Cookies &amp; authentication</h2>
            </div>
            <p>
              This website uses essential cookies to keep you logged in to your Imperium account and
              to secure forms against abuse. We do not use advertising or cross-site tracking
              cookies. Any analytics, if added later, will be privacy-respecting and disclosed here.
            </p>
          </section>
        </Reveal>

        <Reveal>
          <section className="card legal-card">
            <div className="legal-card-head">
              <span className="legal-card-icon" aria-hidden>
                <Icon name="shield" size={22} />
              </span>
              <h2>Your rights &amp; privacy requests</h2>
            </div>
            <p>
              Depending on your jurisdiction (for example, the EU/UK GDPR or California&apos;s
              CCPA), you may have the right to access, correct, or delete your personal data, to
              export a copy of your data in a portable format, to object to certain processing, or
              to withdraw consent. To exercise any of these rights, open a ticket in our Discord and
              we will respond within the timeframe required by law (30 days under GDPR, 45 days
              under CCPA). We will verify your identity before acting on a request.
            </p>
            <p>
              <strong>Children&apos;s privacy:</strong> This Service is not directed to children
              under 13. We do not knowingly collect personal information from children under 13
              (COPPA, 15 U.S.C. §§ 6501–6506). If you believe a child under 13 has provided us
              personal information, contact us on Discord and we will delete it immediately.
            </p>
            <p>
              When you sign in with Discord, Discord processes some data under their own policy. Read
              the{' '}
              <a href="https://discord.com/privacy" target="_blank" rel="noopener noreferrer">
                Discord Privacy Policy
              </a>{' '}
              for details on what they handle.
            </p>
          </section>
        </Reveal>
      </div>

      <Reveal>
        <section className="card legal-foot">
          <h2>Have a privacy question?</h2>
          <p>
            Open a ticket in our Discord for any access, correction, or deletion request. A staff
            member will help verify your identity and respond.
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
            <Link href="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </section>
      </Reveal>
    </SiteLayout>
  );
}
