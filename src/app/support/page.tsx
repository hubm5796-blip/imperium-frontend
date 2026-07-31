import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Support Hub — Seek Counsel | ImperiumMC',
  description:
    'All ImperiumMC support options in one place: Discord support, email, the in-game /help command, FAQ quick links, bug report guidance, account recovery, and privacy/GDPR data controls.',
  alternates: { canonical: '/support' },
};

/* Primary support channels — the roads to the magistrates. */
const CHANNELS: {
  icon: IconName;
  title: string;
  desc: string;
  cta: string;
  href: string;
  accent: string;
  featured?: boolean;
}[] = [
  {
    icon: 'message',
    title: 'Discord (Fastest)',
    desc: 'The swiftest road to counsel. The community and our magistrates answer around the clock in tickets and channels.',
    cta: 'Join the Discord',
    href: DISCORD_URL,
    accent: '#5865f2',
    featured: true,
  },
  {
    icon: 'mail',
    title: 'Email',
    desc: 'For partnerships, press, and matters that need a longer written record. Replies arrive within a few business days.',
    cta: 'Email the Team',
    href: 'mailto:support@imperiummc.com',
    accent: '#d4af37',
  },
  {
    icon: 'help',
    title: 'In-Game /help',
    desc: 'Already inside the empire? Type /help for the full command list, or /ticket to flag a staffer directly from the world.',
    cta: 'Command Reference',
    href: '/faq#technical',
    accent: '#17b978',
  },
  {
    icon: 'scroll',
    title: 'The Tribunal',
    desc: 'Open a tracked support ticket for account, payment, or in-game issues — followed end to end until a verdict.',
    cta: 'Open a Ticket',
    href: '/support/tickets',
    accent: '#e0533a',
  },
];

/* FAQ quick links — most questions answered before they are asked. */
const FAQ_LINKS: { q: string; href: string }[] = [
  { q: 'How do I join the server?', href: '/faq#getting-started' },
  { q: 'How do ranks work?', href: '/faq#gameplay' },
  { q: 'How do I link Discord and Minecraft?', href: '/faq#social' },
  { q: 'What is the refund policy?', href: '/faq#store' },
  { q: 'Which versions are supported?', href: '/faq#technical' },
  { q: 'What currencies exist?', href: '/faq#economy' },
];

/* Bug report guide — the four steps to a clean report. */
const BUG_STEPS: { step: string; title: string; desc: string }[] = [
  { step: '1', title: 'Reproduce It', desc: 'Confirm the bug triggers consistently. Note the exact steps that cause it.' },
  { step: '2', title: 'Capture Evidence', desc: 'Screenshot or record the moment. Note the date, time, and your in-game name.' },
  { step: '3', title: 'Describe Clearly', desc: 'What happened? What did you expect? Include rank, prestige, and any gear involved.' },
  { step: '4', title: 'Submit a Report', desc: 'Open a #bug-report ticket in Discord with everything above for fast triage.' },
];

/* Account recovery — what to bring to recover a lost identity. */
const RECOVERY: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'link',
    title: 'Know Your Discord',
    desc: 'Your Discord account is the key. If you still have access to it, we can restore everything tied to your citizen.',
  },
  {
    icon: 'shield',
    title: 'Linked Minecraft',
    desc: 'A linked Minecraft UUID gives us a second anchor to verify you, even if Discord access is interrupted.',
  },
  {
    icon: 'mail',
    title: 'Open a Recovery Ticket',
    desc: 'Message us in Discord or email with proof of ownership. We never hand an account to anyone but its owner.',
  },
];

/* Privacy / GDPR — your data, your command. */
const PRIVACY: { icon: IconName; command: string; title: string; desc: string }[] = [
  {
    icon: 'package',
    command: '/dataexport',
    title: 'Export Your Data',
    desc: 'Download a full copy of the data we hold about your citizen — stats, balances, purchases, and cosmetics.',
  },
  {
    icon: 'skull',
    command: '/datadelete',
    title: 'Delete Your Data',
    desc: 'Permanently erase your account data. This cannot be undone — your rank, cosmetics, and history are gone.',
  },
];

const CSS = `
.sp-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.sp-hero { position: relative; overflow: hidden; padding: clamp(2rem, 5vw, 3.5rem); border-radius: var(--radius-xl); border: 1px solid var(--border); }
.sp-hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(212,175,55,.16), transparent 60%), radial-gradient(ellipse 50% 60% at 90% 100%, rgba(139,0,0,.12), transparent 55%); pointer-events: none; }
.sp-hero-inner { position: relative; z-index: 2; max-width: 780px; }
.sp-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.sp-lead { font-size: clamp(1rem, 2vw, 1.18rem); color: var(--text-muted); line-height: 1.75; margin-bottom: 1.75rem; }
.sp-hero-ctas { display: flex; gap: 1rem; flex-wrap: wrap; }

/* ---- Section head ---- */
.sp-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.sp-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.sp-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- Channels ---- */
.sp-channels { display: grid; gap: 1.3rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); }
.sp-channel { display: flex; flex-direction: column; gap: .85rem; padding: 1.85rem; background: linear-gradient(180deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.sp-channel::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--ch-accent); opacity: .65; }
.sp-channel:hover { transform: translateY(-6px); border-color: var(--ch-accent); box-shadow: 0 24px 56px -20px color-mix(in srgb, var(--ch-accent) 35%, transparent); }
.sp-channel.featured { border-color: var(--border-strong); box-shadow: 0 0 0 1px rgba(212,175,55,.2); }
.sp-channel-head { display: flex; align-items: center; gap: .85rem; }
.sp-channel-icon { width: 48px; height: 48px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--ch-accent) 14%, transparent); border: 1px solid color-mix(in srgb, var(--ch-accent) 30%, transparent); color: var(--ch-accent); }
.sp-channel-title { font-size: 1.15rem; font-weight: 700; color: var(--imperium-gold); }
.sp-channel-desc { color: var(--text-muted); font-size: .92rem; line-height: 1.7; flex: 1; }
.sp-channel-link { align-self: flex-start; }

/* ---- Two-column: FAQ + bug guide ---- */
.sp-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 1.75rem; align-items: start; }
@media (max-width: 900px) { .sp-two-col { grid-template-columns: 1fr; } }
.sp-panel { padding: 1.85rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); }
.sp-panel-head { margin-bottom: 1.4rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-strong); }
.sp-panel-title { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--imperium-gold); }
.sp-panel-sub { font-size: .86rem; color: var(--text-muted); margin-top: .25rem; }

/* FAQ quick links */
.sp-faq-list { display: flex; flex-direction: column; gap: .7rem; }
.sp-faq-link { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem 1.15rem; background: rgba(212,175,55,.04); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.sp-faq-link:hover { border-color: var(--border-strong); background: rgba(212,175,55,.08); transform: translateX(4px); }
.sp-faq-q { font-size: .92rem; color: var(--text); }
.sp-faq-arrow { color: var(--imperium-gold); flex-shrink: 0; }

/* Bug guide steps */
.sp-bug { display: flex; flex-direction: column; gap: .9rem; }
.sp-bug-step { display: flex; gap: 1rem; align-items: flex-start; padding: 1rem 1.15rem; border-radius: var(--radius-md); border: 1px solid var(--border); background: rgba(10,10,10,.4); transition: var(--transition); }
.sp-bug-step:hover { border-color: var(--border-strong); transform: translateX(4px); }
.sp-bug-num { width: 34px; height: 34px; flex-shrink: 0; display: grid; place-items: center; border-radius: 50%; background: rgba(139,0,0,.14); border: 1px solid rgba(139,0,0,.4); font-family: var(--font-display); font-weight: 800; color: var(--imperium-blood-light); }
.sp-bug-title { font-size: .98rem; font-weight: 700; color: var(--imperium-gold); margin-bottom: .2rem; }
.sp-bug-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.6; }

/* ---- Recovery grid ---- */
.sp-recovery { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); }
.sp-rec { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.sp-rec:hover { border-color: var(--border-strong); transform: translateY(-4px); }
.sp-rec-icon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); margin-bottom: .9rem; }
.sp-rec-title { font-size: 1.05rem; font-weight: 700; color: var(--imperium-gold); margin-bottom: .35rem; }
.sp-rec-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

/* ---- Privacy / GDPR ---- */
.sp-privacy-grid { display: grid; gap: 1.2rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
.sp-priv { padding: 1.75rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); position: relative; overflow: hidden; transition: var(--transition); }
.sp-priv::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); opacity: .55; }
.sp-priv:hover { border-color: var(--border-strong); transform: translateY(-4px); }
.sp-priv-head { display: flex; align-items: center; gap: .85rem; margin-bottom: .85rem; }
.sp-priv-icon { width: 42px; height: 42px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.sp-priv-command { font-family: var(--font-mono); font-size: .82rem; color: var(--imperium-gold-light); background: rgba(10,10,10,.5); border: 1px solid var(--border); padding: .15rem .5rem; border-radius: var(--radius-sm); letter-spacing: .02em; }
.sp-priv-title { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; color: var(--imperium-gold); }
.sp-priv-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

/* ---- CTA ---- */
.sp-cta { position: relative; border-radius: var(--radius-xl); border: 1px solid var(--border-strong); overflow: hidden; padding: clamp(2.25rem, 6vw, 3.75rem); text-align: center; }
.sp-cta-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 60% 80% at 50% 0%, rgba(212,175,55,.18), transparent 60%), linear-gradient(135deg, rgba(139,0,0,.12), transparent 50%); }
.sp-cta-inner { position: relative; z-index: 2; max-width: 560px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: .85rem; }
.sp-cta h2 { font-size: clamp(1.6rem, 3.5vw, 2.25rem); font-weight: 900; }
.sp-cta p { color: var(--text); opacity: .88; line-height: 1.7; }
.sp-cta-actions { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; margin-top: .75rem; }
`;

export default function SupportHubPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="sp-page">
        {/* HERO */}
        <Reveal>
          <section className="sp-hero">
            <div className="sp-hero-bg" aria-hidden />
            <div className="sp-hero-inner">
              <Reveal>
                <span className="eyebrow">Seek Counsel</span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="sp-title">
                  How may the <span className="text-gradient-gold">Empire</span> help?
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="sp-lead">
                  Every road to the magistrates, gathered in one forum. Whether you need a quick
                  answer, a tracked ticket, account recovery, or control over your own data &mdash;
                  start here. The fastest path is always Discord.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="sp-hero-ctas">
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-glow"
                  >
                    Join the Discord
                  </a>
                  <Link href="/support/tickets" className="btn btn-outline">
                    Open a Tribunal Ticket
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>
        </Reveal>

        {/* CHANNELS */}
        <section>
          <Reveal className="sp-head">
            <span className="eyebrow">The Roads In</span>
            <h2>Support Channels</h2>
            <p>Four ways to reach us, each tuned to a different need. Pick the road that fits your message.</p>
          </Reveal>
          <div className="sp-channels">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.title} delay={i * 70} style={{ ['--ch-accent' as string]: c.accent }}>
                <article className={`sp-channel${c.featured ? ' featured' : ''}`}>
                  <div className="sp-channel-head">
                    <span className="sp-channel-icon" aria-hidden>
                      <Icon name={c.icon} size={24} />
                    </span>
                    <h3 className="sp-channel-title">{c.title}</h3>
                  </div>
                  <p className="sp-channel-desc">{c.desc}</p>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`btn ${c.featured ? 'btn-gold' : 'btn-outline'} sp-channel-link`}
                  >
                    {c.cta}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* FAQ + BUG GUIDE */}
        <section>
          <div className="sp-two-col">
            <Reveal>
              <aside className="sp-panel">
                <div className="sp-panel-head">
                  <div className="sp-panel-title">FAQ Quick Links</div>
                  <div className="sp-panel-sub">The questions we hear most &mdash; jump straight to the answer.</div>
                </div>
                <div className="sp-faq-list">
                  {FAQ_LINKS.map((f) => (
                    <Link key={f.q} href={f.href} className="sp-faq-link">
                      <span className="sp-faq-q">{f.q}</span>
                      <Icon name="arrow-right" size={16} className="sp-faq-arrow" />
                    </Link>
                  ))}
                </div>
                <div style={{ marginTop: '1.25rem', textAlign: 'center' }}>
                  <Link href="/faq" className="btn btn-outline">
                    Browse the Full FAQ
                  </Link>
                </div>
              </aside>
            </Reveal>

            <Reveal delay={120}>
              <aside className="sp-panel">
                <div className="sp-panel-head">
                  <div className="sp-panel-title">Bug Report Guide</div>
                  <div className="sp-panel-sub">A clear report is the fastest path to a fix &mdash; four steps.</div>
                </div>
                <div className="sp-bug">
                  {BUG_STEPS.map((s) => (
                    <div key={s.step} className="sp-bug-step">
                      <div className="sp-bug-num" aria-hidden>{s.step}</div>
                      <div>
                        <div className="sp-bug-title">{s.title}</div>
                        <div className="sp-bug-desc">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* ACCOUNT RECOVERY */}
        <section>
          <Reveal className="sp-head">
            <span className="eyebrow">Lost Your Way?</span>
            <h2>Account Recovery</h2>
            <p>Locked out or lost access? We can restore your citizen &mdash; here is what helps us verify you.</p>
          </Reveal>
          <div className="sp-recovery">
            {RECOVERY.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <article className="sp-rec">
                  <div className="sp-rec-icon" aria-hidden>
                    <Icon name={r.icon} size={22} />
                  </div>
                  <h3 className="sp-rec-title">{r.title}</h3>
                  <p className="sp-rec-desc">{r.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PRIVACY / GDPR */}
        <section>
          <Reveal className="sp-head">
            <span className="eyebrow">Your Data, Your Command</span>
            <h2>Privacy &amp; GDPR</h2>
            <p>
              You own your data. These in-game commands let you export or erase everything we hold
              about your citizen &mdash; no ticket required.
            </p>
          </Reveal>
          <div className="sp-privacy-grid">
            {PRIVACY.map((p, i) => (
              <Reveal key={p.command} delay={i * 70}>
                <article className="sp-priv">
                  <div className="sp-priv-head">
                    <span className="sp-priv-icon" aria-hidden>
                      <Icon name={p.icon} size={22} />
                    </span>
                    <span>
                      <span className="sp-priv-command">{p.command}</span>
                    </span>
                  </div>
                  <h3 className="sp-priv-title">{p.title}</h3>
                  <p className="sp-priv-desc">{p.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={120}>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '.9rem', marginTop: '1.5rem', maxWidth: 620, marginInline: 'auto' }}>
              Prefer to do it from the web? Full data controls arrive in the dashboard at launch. For
              now, run the commands in-game or message a magistrate on Discord.
            </p>
          </Reveal>
        </section>

        {/* CTA */}
        <Reveal>
          <section className="sp-cta">
            <div className="sp-cta-bg" aria-hidden />
            <div className="sp-cta-inner">
              <span className="eyebrow">Still Seeking Counsel?</span>
              <h2>The magistrates await on Discord</h2>
              <p>
                For anything not covered here, the Discord community and our staff answer around the
                clock. Drop in and a veteran will point you the right way.
              </p>
              <div className="sp-cta-actions">
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-glow"
                >
                  Join the Discord
                </a>
                <Link href="/contact" className="btn btn-outline">
                  Other Ways to Reach Us
                </Link>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
