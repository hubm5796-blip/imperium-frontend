import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Contact & Support — Send a Messenger | ImperiumMC',
  description:
    'Reach the ImperiumMC team: Discord and email support channels, a contact form, FAQ quick links, response time expectations, and bug report guidelines. The fastest way to reach us is Discord.',
  alternates: { canonical: '/contact' },
};

const CHANNELS: { icon: IconName; title: string; desc: string; cta: string; href: string; accent: string }[] = [
  {
    icon: 'message',
    title: 'Discord (Fastest)',
    desc: 'The quickest way to reach the team and community. Open a ticket for account, payment, or in-game support.',
    cta: 'Join Discord',
    href: 'https://discord.gg/9qdP3Uqx3q',
    accent: '#5865f2',
  },
  {
    icon: 'mail',
    title: 'Email',
    desc: 'For partnerships, press, and business inquiries. Full contact details arrive with the launch.',
    cta: 'Email the team',
    href: 'mailto:contact@imperiummc.com',
    accent: '#d4af37',
  },
  {
    icon: 'tag',
    title: 'Support Tickets',
    desc: 'Logged-in players can open an in-Discord ticket for account, payment, or gameplay issues, tracked end-to-end.',
    cta: 'Open a ticket',
    href: 'https://discord.gg/9qdP3Uqx3q',
    accent: '#17b978',
  },
];

const SUBJECTS = [
  'General Question',
  'Bug Report',
  'Account / Payment Issue',
  'Partnership / Press',
  'Feedback / Suggestion',
  'Other',
];

const FAQ_LINKS: { q: string; href: string }[] = [
  { q: 'When does Imperium launch?', href: '/roadmap' },
  { q: 'Is it really free to play?', href: '/store' },
  { q: 'How does prestige work?', href: '/prestige-guide' },
  { q: 'What are the ranks?', href: '/progression' },
  { q: 'How do I join the beta?', href: '/community' },
  { q: 'What features are included?', href: '/features' },
];

const RESPONSE: { channel: string; time: string; icon: IconName }[] = [
  { channel: 'Discord tickets', time: 'Under 24 hours', icon: 'message' },
  { channel: 'Discord general chat', time: 'Usually within minutes', icon: 'message' },
  { channel: 'Email inquiries', time: '1-3 business days', icon: 'mail' },
  { channel: 'Bug reports', time: 'Triaged within 48 hours', icon: 'alert' },
];

const BUG_STEPS: { step: string; title: string; desc: string }[] = [
  { step: '1', title: 'Reproduce It', desc: 'Confirm the bug happens consistently. Note the exact steps that trigger it.' },
  { step: '2', title: 'Capture Evidence', desc: 'Take a screenshot or short recording. Note the date, time, and your in-game name.' },
  { step: '3', title: 'Describe Clearly', desc: 'What happened? What did you expect? Include your rank, prestige, and any gear involved.' },
  { step: '4', title: 'Submit via Ticket', desc: 'Open a #bug-report ticket in Discord with all the above. A staff member will triage it.' },
];

const CSS = `
.ct-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.ct-hero { text-align: center; padding-block: clamp(1rem, 3vw, 2rem) 0; }
.ct-hero-inner { max-width: 760px; margin: 0 auto; }
.ct-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.ct-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; }

/* ---- Section head ---- */
.ct-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.ct-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.ct-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- Channels ---- */
.ct-channels { display: grid; gap: 1.3rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
.ct-channel { display: flex; flex-direction: column; gap: .85rem; padding: 1.85rem; background: linear-gradient(180deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.ct-channel::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--ch-accent); opacity: .65; }
.ct-channel:hover { transform: translateY(-6px); border-color: var(--ch-accent); box-shadow: 0 24px 56px -20px color-mix(in srgb, var(--ch-accent) 35%, transparent); }
.ct-channel-icon { width: 52px; height: 52px; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--ch-accent) 14%, transparent); border: 1px solid color-mix(in srgb, var(--ch-accent) 30%, transparent); color: var(--ch-accent); }
.ct-channel-title { font-size: 1.2rem; font-weight: 700; color: var(--imperium-gold); }
.ct-channel-desc { color: var(--text-muted); font-size: .92rem; line-height: 1.7; flex: 1; }
.ct-channel-link { align-self: flex-start; }

/* ---- Contact form + FAQ two-col ---- */
.ct-two-col { display: grid; grid-template-columns: 1.3fr 1fr; gap: 1.75rem; align-items: start; }
@media (max-width: 880px) { .ct-two-col { grid-template-columns: 1fr; } }

.ct-form { padding: 2rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); }
.ct-form-head { margin-bottom: 1.75rem; }
.ct-form-head h3 { font-size: 1.35rem; font-weight: 800; color: var(--imperium-gold); }
.ct-form-head p { color: var(--text-muted); font-size: .9rem; margin-top: .35rem; }
.ct-field { margin-bottom: 1.25rem; }
.ct-field:last-child { margin-bottom: 0; }
.ct-label { display: block; font-family: var(--font-display); font-size: .72rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--imperium-gold-light); margin-bottom: .5rem; }
.ct-input { width: 100%; }
.ct-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
@media (max-width: 540px) { .ct-row2 { grid-template-columns: 1fr; } }
.ct-select { width: 100%; padding: .85rem 1.1rem; background: rgba(10,10,10,.6); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text); font-family: var(--font-body); font-size: .95rem; min-height: 48px; transition: var(--transition); appearance: none; cursor: pointer; background-image: linear-gradient(45deg, transparent 50%, var(--imperium-gold) 50%), linear-gradient(135deg, var(--imperium-gold) 50%, transparent 50%); background-position: calc(100% - 18px) 20px, calc(100% - 13px) 20px; background-size: 5px 5px, 5px 5px; background-repeat: no-repeat; padding-right: 2.5rem; }
.ct-select:focus { outline: none; border-color: var(--imperium-gold); box-shadow: 0 0 0 3px rgba(212,175,55,.15); }
.ct-select option { background: var(--imperium-onyx); color: var(--text); }
.ct-textarea { width: 100%; padding: .85rem 1.1rem; background: rgba(10,10,10,.6); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text); font-family: var(--font-body); font-size: .95rem; min-height: 140px; resize: vertical; transition: var(--transition); }
.ct-textarea:focus { outline: none; border-color: var(--imperium-gold); box-shadow: 0 0 0 3px rgba(212,175,55,.15); }
.ct-form-note { margin-top: 1rem; font-size: .8rem; color: var(--text-dim); text-align: center; }

/* ---- FAQ quick links ---- */
.ct-faq { padding: 2rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); }
.ct-faq h3 { font-size: 1.35rem; font-weight: 800; color: var(--imperium-gold); margin-bottom: .35rem; }
.ct-faq > p { color: var(--text-muted); font-size: .9rem; margin-bottom: 1.5rem; }
.ct-faq-list { display: flex; flex-direction: column; gap: .7rem; }
.ct-faq-link { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .9rem 1.15rem; background: rgba(212,175,55,.04); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.ct-faq-link:hover { border-color: var(--border-strong); background: rgba(212,175,55,.08); transform: translateX(4px); }
.ct-faq-q { font-size: .92rem; color: var(--text); }
.ct-faq-arrow { color: var(--imperium-gold); flex-shrink: 0; }

/* ---- Response times ---- */
.ct-response { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
.ct-resp { padding: 1.5rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; align-items: center; gap: 1rem; transition: var(--transition); }
.ct-resp:hover { border-color: var(--border-strong); transform: translateY(-3px); }
.ct-resp-icon { width: 44px; height: 44px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.ct-resp-channel { font-size: .82rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: .06em; }
.ct-resp-time { font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); font-size: .98rem; }

/* ---- Bug report ---- */
.ct-bug { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
.ct-bug-step { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); position: relative; transition: var(--transition); }
.ct-bug-step:hover { border-color: var(--border-strong); transform: translateY(-4px); }
.ct-bug-num { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 50%; background: rgba(139,0,0,.14); border: 1px solid rgba(139,0,0,.4); font-family: var(--font-display); font-weight: 800; color: var(--imperium-blood-light); margin-bottom: .85rem; }
.ct-bug-title { font-size: 1.05rem; font-weight: 700; color: var(--imperium-gold); margin-bottom: .35rem; }
.ct-bug-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.6; }
`;

export default function ContactPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="ct-page">
        {/* HERO */}
        <section className="ct-hero">
          <div className="ct-hero-inner">
            <Reveal>
              <span className="eyebrow">Send a Messenger</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="ct-title">
                Reach the <span className="text-gradient-gold">Empire</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="ct-lead">
                Questions, partnerships, press, a bug to report, or just want to talk? Here is how to
                reach the Imperium team. The fastest route is always the Discord &mdash; our
                magistrates keep watch around the clock.
              </p>
            </Reveal>
          </div>
        </section>

        {/* CHANNELS */}
        <section>
          <Reveal className="ct-head">
            <span className="eyebrow">The Roads In</span>
            <h2>Support Channels</h2>
            <p>Three ways to reach us, each tuned to a different need. Pick the road that fits your message.</p>
          </Reveal>
          <div className="ct-channels">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.title} delay={i * 70} style={{ ['--ch-accent' as string]: c.accent }}>
                <article className="ct-channel">
                  <span className="ct-channel-icon" aria-hidden>
                    <Icon name={c.icon} size={26} />
                  </span>
                  <h3 className="ct-channel-title">{c.title}</h3>
                  <p className="ct-channel-desc">{c.desc}</p>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn btn-outline ct-channel-link"
                  >
                    {c.cta}
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT FORM + FAQ */}
        <section>
          <div className="ct-two-col">
            <Reveal>
              <form className="ct-form" action="/contact" method="post">
                <div className="ct-form-head">
                  <h3>Send a Message</h3>
                  <p>Prefer a form? Drop us a line and we will route it to the right magistrate.</p>
                </div>
                <div className="ct-row2">
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-name">Your Name</label>
                    <input id="ct-name" name="name" type="text" className="input ct-input" placeholder="Gaius Julius" required />
                  </div>
                  <div className="ct-field">
                    <label className="ct-label" htmlFor="ct-email">Email</label>
                    <input id="ct-email" name="email" type="email" className="input ct-input" placeholder="you@rome.com" required />
                  </div>
                </div>
                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-subject">Subject</label>
                  <select id="ct-subject" name="subject" className="ct-select" defaultValue={SUBJECTS[0]}>
                    {SUBJECTS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="ct-field">
                  <label className="ct-label" htmlFor="ct-message">Message</label>
                  <textarea id="ct-message" name="message" className="ct-textarea" placeholder="Tell us what is on your mind..." required />
                </div>
                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Dispatch the Messenger
                </button>
                <p className="ct-form-note">This form is a mockup &mdash; live submission arrives with launch. Use Discord for now.</p>
              </form>
            </Reveal>

            <Reveal delay={120}>
              <aside className="ct-faq">
                <h3>Quick Answers</h3>
                <p>The questions we hear most &mdash; jump straight to the answer.</p>
                <div className="ct-faq-list">
                  {FAQ_LINKS.map((f) => (
                    <Link key={f.q} href={f.href} className="ct-faq-link">
                      <span className="ct-faq-q">{f.q}</span>
                      <Icon name="arrow-right" size={16} className="ct-faq-arrow" />
                    </Link>
                  ))}
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* RESPONSE TIMES */}
        <section>
          <Reveal className="ct-head">
            <span className="eyebrow">When to Expect a Reply</span>
            <h2>Response Times</h2>
            <p>Our magistrates answer as swiftly as the legions march. Here is what to expect by channel.</p>
          </Reveal>
          <div className="ct-response">
            {RESPONSE.map((r, i) => (
              <Reveal key={r.channel} delay={i * 70}>
                <div className="ct-resp">
                  <span className="ct-resp-icon" aria-hidden>
                    <Icon name={r.icon} size={22} />
                  </span>
                  <span>
                    <span className="ct-resp-channel">{r.channel}</span>
                    <span className="ct-resp-time">{r.time}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* BUG REPORT */}
        <section>
          <Reveal className="ct-head">
            <span className="eyebrow">Found a Glitch in the Empire?</span>
            <h2>Bug Report Guidelines</h2>
            <p>A clear, reproducible report is the fastest path to a fix. Follow these four steps.</p>
          </Reveal>
          <div className="ct-bug">
            {BUG_STEPS.map((s, i) => (
              <Reveal key={s.step} delay={i * 70}>
                <div className="ct-bug-step">
                  <div className="ct-bug-num" aria-hidden>{s.step}</div>
                  <h3 className="ct-bug-title">{s.title}</h3>
                  <p className="ct-bug-desc">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Still unsure where to start? Discord is always the answer.
            </p>
            <a href="https://discord.gg/9qdP3Uqx3q" target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-glow">
              Join the Discord
            </a>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
