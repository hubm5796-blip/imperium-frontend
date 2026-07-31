import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The Tribunal — Support Tickets | ImperiumMC',
  description:
    'ImperiumMC support tickets: open a hearing before the Tribunal, track active cases, view response times, and reach the knowledge archives. Your petition to the Senate, end to end.',
  alternates: { canonical: '/support/tickets' },
};

/* How the Tribunal works — the four-step petition path. */
const PROCESS: { step: string; title: string; desc: string; icon: IconName }[] = [
  {
    step: 'I',
    title: 'Lodge Your Petition',
    desc: 'Open a ticket in Discord or through your dashboard once accounts go live. Pick the category that fits — account, payment, in-game, or general.',
    icon: 'scroll',
  },
  {
    step: 'II',
    title: 'A Magistrate Answers',
    desc: 'A support magistrate reviews your case and responds, usually within hours. Complex hearings may take longer — you will be kept informed.',
    icon: 'landmark',
  },
  {
    step: 'III',
    title: 'Present Your Evidence',
    desc: 'Share screenshots, timestamps, or in-game names. The clearer your report, the faster the verdict. Reply in the same ticket thread.',
    icon: 'shield',
  },
  {
    step: 'IV',
    title: 'Verdict & Resolution',
    desc: 'Your case is resolved and closed. Reopen it any time if the issue returns — every ticket is kept on record for follow-up.',
    icon: 'check',
  },
];

/* Active tickets — placeholder data showing the dashboard mockup. */
type TicketStatus = 'open' | 'awaiting' | 'resolved';
const STATUS_META: Record<TicketStatus, { label: string; pill: string }> = {
  open: { label: 'In Hearing', pill: 'pill-gold' },
  awaiting: { label: 'Awaiting Your Reply', pill: 'pill-blood' },
  resolved: { label: 'Resolved', pill: 'pill-dim' },
};

const ACTIVE_TICKETS: {
  id: string;
  subject: string;
  category: string;
  status: TicketStatus;
  updated: string;
  priority: 'High' | 'Normal' | 'Low';
}[] = [
  {
    id: 'IMT-4821',
    subject: 'Discord link not syncing roles',
    category: 'Account & Linking',
    status: 'open',
    updated: '2 hours ago',
    priority: 'Normal',
  },
  {
    id: 'IMT-4815',
    subject: 'Refund request — duplicate Aureus purchase',
    category: 'Store & Payments',
    status: 'awaiting',
    updated: '1 day ago',
    priority: 'High',
  },
  {
    id: 'IMT-4803',
    subject: 'Stuck in prestige reset loop',
    category: 'In-Game Issues',
    status: 'resolved',
    updated: '3 days ago',
    priority: 'High',
  },
];

/* Support hours and response expectations. */
const RESPONSE: { channel: string; time: string; icon: IconName }[] = [
  { channel: 'Discord tickets', time: 'Under 24 hours', icon: 'message' },
  { channel: 'High-priority billing', time: 'Under 6 hours', icon: 'credit-card' },
  { channel: 'Bug reports', time: 'Triaged within 48 hours', icon: 'alert' },
  { channel: 'Email inquiries', time: '1-3 business days', icon: 'mail' },
];

/* Knowledge base quick links — jump to the FAQ categories. */
const KB_LINKS: { q: string; href: string }[] = [
  { q: 'How do I join the server?', href: '/faq#getting-started' },
  { q: 'How do ranks work?', href: '/faq#gameplay' },
  { q: 'How do I link Discord and Minecraft?', href: '/faq#social' },
  { q: 'What is the refund policy?', href: '/faq#store' },
  { q: 'Which versions are supported?', href: '/faq#technical' },
  { q: 'What currencies exist?', href: '/faq#economy' },
];

const CSS = `
.tb-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.tb-hero { position: relative; overflow: hidden; padding: clamp(2rem, 5vw, 3.5rem); border-radius: var(--radius-xl); border: 1px solid var(--border); }
.tb-hero-bg { position: absolute; inset: 0; background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(212,175,55,.16), transparent 60%), radial-gradient(ellipse 50% 60% at 90% 100%, rgba(139,0,0,.12), transparent 55%); pointer-events: none; }
.tb-hero-inner { position: relative; z-index: 2; max-width: 780px; }
.tb-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.tb-lead { font-size: clamp(1rem, 2vw, 1.18rem); color: var(--text-muted); line-height: 1.75; margin-bottom: 1.75rem; }
.tb-hero-ctas { display: flex; gap: 1rem; flex-wrap: wrap; }

/* ---- Section head ---- */
.tb-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.tb-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.tb-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- Process steps ---- */
.tb-process { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
.tb-step { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); position: relative; overflow: hidden; transition: var(--transition); }
.tb-step::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); opacity: .55; transition: opacity var(--transition); }
.tb-step:hover { border-color: var(--border-strong); transform: translateY(-5px); box-shadow: 0 20px 44px -22px rgba(0,0,0,.75); }
.tb-step:hover::before { opacity: 1; }
.tb-step-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: .85rem; }
.tb-step-icon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.tb-step-num { font-family: var(--font-display); font-weight: 800; font-size: 1.4rem; color: var(--imperium-gold-dark); line-height: 1; letter-spacing: .04em; }
.tb-step-title { font-size: 1.08rem; font-weight: 700; color: var(--imperium-gold); margin-bottom: .4rem; }
.tb-step-desc { color: var(--text-muted); font-size: .9rem; line-height: 1.65; }

/* ---- Two-column: active tickets + create form ---- */
.tb-two-col { display: grid; grid-template-columns: 1.15fr 1fr; gap: 1.75rem; align-items: start; }
@media (max-width: 900px) { .tb-two-col { grid-template-columns: 1fr; } }

/* Active tickets panel */
.tb-panel { padding: 1.85rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); }
.tb-panel-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-bottom: 1.4rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-strong); }
.tb-panel-title { font-family: var(--font-display); font-size: 1.3rem; font-weight: 800; color: var(--imperium-gold); }
.tb-panel-sub { font-size: .82rem; color: var(--text-muted); }
.tb-tickets { display: flex; flex-direction: column; gap: .8rem; }
.tb-ticket { padding: 1.05rem 1.2rem; background: rgba(10,10,10,.4); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.tb-ticket:hover { border-color: var(--border-strong); transform: translateX(4px); }
.tb-ticket-row1 { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: .35rem; }
.tb-ticket-id { font-family: var(--font-mono); font-size: .78rem; color: var(--imperium-gold-light); letter-spacing: .04em; }
.tb-ticket-subject { font-size: .95rem; color: var(--text); font-weight: 500; margin-bottom: .5rem; }
.tb-ticket-meta { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; font-size: .76rem; color: var(--text-muted); }
.tb-ticket-cat { text-transform: uppercase; letter-spacing: .06em; }
.tb-ticket-dot { width: 3px; height: 3px; border-radius: 50%; background: var(--text-dim); }

/* Create ticket form */
.tb-field { margin-bottom: 1.1rem; }
.tb-field:last-child { margin-bottom: 0; }
.tb-label { display: block; font-family: var(--font-display); font-size: .72rem; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--imperium-gold-light); margin-bottom: .5rem; }
.tb-select { width: 100%; padding: .85rem 1.1rem; background: rgba(10,10,10,.6); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text); font-family: var(--font-body); font-size: .95rem; min-height: 48px; transition: var(--transition); appearance: none; cursor: pointer; background-image: linear-gradient(45deg, transparent 50%, var(--imperium-gold) 50%), linear-gradient(135deg, var(--imperium-gold) 50%, transparent 50%); background-position: calc(100% - 18px) 20px, calc(100% - 13px) 20px; background-size: 5px 5px, 5px 5px; background-repeat: no-repeat; padding-right: 2.5rem; }
.tb-select:focus { outline: none; border-color: var(--imperium-gold); box-shadow: 0 0 0 3px rgba(212,175,55,.15); }
.tb-select option { background: var(--imperium-onyx); color: var(--text); }
.tb-textarea { width: 100%; padding: .85rem 1.1rem; background: rgba(10,10,10,.6); border: 1px solid var(--border); border-radius: var(--radius-md); color: var(--text); font-family: var(--font-body); font-size: .95rem; min-height: 110px; resize: vertical; transition: var(--transition); }
.tb-textarea:focus { outline: none; border-color: var(--imperium-gold); box-shadow: 0 0 0 3px rgba(212,175,55,.15); }
.tb-prio { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
.tb-prio-opt { padding: .6rem .5rem; text-align: center; font-size: .8rem; font-weight: 600; letter-spacing: .04em; border-radius: var(--radius-sm); border: 1px solid var(--border); background: rgba(10,10,10,.4); color: var(--text-muted); cursor: pointer; transition: var(--transition); text-transform: uppercase; }
.tb-prio-opt.is-active { border-color: var(--imperium-gold); background: rgba(212,175,55,.12); color: var(--imperium-gold-light); }
.tb-form-note { margin-top: 1rem; font-size: .8rem; color: var(--text-dim); text-align: center; }

/* ---- Response times ---- */
.tb-response { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
.tb-resp { padding: 1.4rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); display: flex; align-items: center; gap: 1rem; transition: var(--transition); }
.tb-resp:hover { border-color: var(--border-strong); transform: translateY(-3px); }
.tb-resp-icon { width: 44px; height: 44px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.tb-resp-channel { font-size: .8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: .06em; }
.tb-resp-time { font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); font-size: .98rem; }

/* ---- Hours strip ---- */
.tb-hours { display: grid; gap: 1.5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); padding: clamp(1.75rem, 4vw, 2.5rem); }
.tb-hour-block { text-align: center; }
.tb-hour-icon { width: 48px; height: 48px; margin: 0 auto .85rem; display: grid; place-items: center; border-radius: 50%; background: rgba(212,175,55,.1); border: 1px solid var(--border-strong); color: var(--imperium-gold); }
.tb-hour-label { font-size: .76rem; text-transform: uppercase; letter-spacing: .08em; color: var(--text-muted); margin-bottom: .3rem; }
.tb-hour-value { font-family: var(--font-display); font-weight: 700; color: var(--imperium-gold); font-size: 1.05rem; }

/* ---- Knowledge base quick links ---- */
.tb-kb-list { display: flex; flex-direction: column; gap: .7rem; max-width: 760px; margin: 0 auto; }
.tb-kb-link { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .95rem 1.2rem; background: rgba(212,175,55,.04); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); }
.tb-kb-link:hover { border-color: var(--border-strong); background: rgba(212,175,55,.08); transform: translateX(4px); }
.tb-kb-q { font-size: .94rem; color: var(--text); }
.tb-kb-arrow { color: var(--imperium-gold); flex-shrink: 0; }
`;

export default function SupportTicketsPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="tb-page">
        {/* HERO */}
        <Reveal>
          <section className="tb-hero">
            <div className="tb-hero-bg" aria-hidden />
            <div className="tb-hero-inner">
              <Reveal>
                <span className="eyebrow">The Tribunal</span>
              </Reveal>
              <Reveal delay={100}>
                <h1 className="tb-title">
                  Petition the <span className="text-gradient-gold">Senate</span>
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p className="tb-lead">
                  Need an account fix, a refund, or a ruling on a rule-breaker? Open a hearing before
                  the Tribunal and a magistrate will take up your case. Every petition is tracked
                  end to end &mdash; nothing is lost to the archives.
                </p>
              </Reveal>
              <Reveal delay={300}>
                <div className="tb-hero-ctas">
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-glow"
                  >
                    Open a Ticket on Discord
                  </a>
                  <Link href="/support" className="btn btn-outline">
                    All Support Options
                  </Link>
                </div>
              </Reveal>
            </div>
          </section>
        </Reveal>

        {/* PROCESS */}
        <section>
          <Reveal className="tb-head">
            <span className="eyebrow">How the Tribunal Works</span>
            <h2>Four Steps to a Verdict</h2>
            <p>
              From the moment you lodge a petition to its final resolution &mdash; here is the path
              every ticket follows.
            </p>
          </Reveal>
          <div className="tb-process">
            {PROCESS.map((s, i) => (
              <Reveal key={s.step} delay={i * 70}>
                <article className="tb-step">
                  <div className="tb-step-head">
                    <span className="tb-step-icon" aria-hidden>
                      <Icon name={s.icon} size={22} />
                    </span>
                    <span className="tb-step-num" aria-hidden>{s.step}</span>
                  </div>
                  <h3 className="tb-step-title">{s.title}</h3>
                  <p className="tb-step-desc">{s.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ACTIVE TICKETS + CREATE FORM */}
        <section>
          <div className="tb-two-col">
            {/* Active tickets */}
            <Reveal>
              <div className="tb-panel">
                <div className="tb-panel-head">
                  <div>
                    <div className="tb-panel-title">Your Active Hearings</div>
                    <div className="tb-panel-sub">Sample data &mdash; live tracking arrives with launch</div>
                  </div>
                  <span className="chip">{ACTIVE_TICKETS.length} Open</span>
                </div>
                <div className="tb-tickets">
                  {ACTIVE_TICKETS.map((t) => {
                    const meta = STATUS_META[t.status];
                    return (
                      <div key={t.id} className="tb-ticket">
                        <div className="tb-ticket-row1">
                          <span className="tb-ticket-id">{t.id}</span>
                          <span className={`pill ${meta.pill}`}>{meta.label}</span>
                        </div>
                        <div className="tb-ticket-subject">{t.subject}</div>
                        <div className="tb-ticket-meta">
                          <span className="tb-ticket-cat">{t.category}</span>
                          <span className="tb-ticket-dot" aria-hidden />
                          <span>{t.priority} priority</span>
                          <span className="tb-ticket-dot" aria-hidden />
                          <span>Updated {t.updated}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Create ticket form */}
            <Reveal delay={120}>
              <form className="tb-panel" action="/support/tickets" method="post">
                <div className="tb-panel-head">
                  <div>
                    <div className="tb-panel-title">Lodge a New Petition</div>
                    <div className="tb-panel-sub">Fill in the details &mdash; the clearer, the faster</div>
                  </div>
                </div>
                <div className="tb-field">
                  <label className="tb-label" htmlFor="tb-cat">Category</label>
                  <select id="tb-cat" name="category" className="tb-select" defaultValue="Account & Linking">
                    <option>Account & Linking</option>
                    <option>Store & Payments</option>
                    <option>In-Game Issues</option>
                    <option>Bug Report</option>
                    <option>General Question</option>
                  </select>
                </div>
                <div className="tb-field">
                  <label className="tb-label" htmlFor="tb-subject">Subject</label>
                  <input
                    id="tb-subject"
                    name="subject"
                    type="text"
                    className="input"
                    placeholder="A short summary of your case"
                    required
                  />
                </div>
                <div className="tb-field">
                  <label className="tb-label">Priority</label>
                  <div className="tb-prio" role="radiogroup" aria-label="Ticket priority">
                    <span className="tb-prio-opt" role="radio" aria-checked="false">Low</span>
                    <span className="tb-prio-opt is-active" role="radio" aria-checked="true">Normal</span>
                    <span className="tb-prio-opt" role="radio" aria-checked="false">High</span>
                  </div>
                </div>
                <div className="tb-field">
                  <label className="tb-label" htmlFor="tb-detail">Details</label>
                  <textarea
                    id="tb-detail"
                    name="details"
                    className="tb-textarea"
                    placeholder="Describe what happened, when, and what you expected. Add screenshots in Discord."
                    required
                  />
                </div>
                <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                  Submit Petition
                </button>
                <p className="tb-form-note">
                  Mockup form &mdash; live submission opens at launch. For now, open a ticket in Discord.
                </p>
              </form>
            </Reveal>
          </div>
        </section>

        {/* RESPONSE TIMES */}
        <section>
          <Reveal className="tb-head">
            <span className="eyebrow">When to Expect a Reply</span>
            <h2>Magistrate Response Times</h2>
            <p>Our magistrates answer as swiftly as the legions march. Here is what to expect.</p>
          </Reveal>
          <div className="tb-response">
            {RESPONSE.map((r, i) => (
              <Reveal key={r.channel} delay={i * 70}>
                <div className="tb-resp">
                  <span className="tb-resp-icon" aria-hidden>
                    <Icon name={r.icon} size={22} />
                  </span>
                  <span>
                    <span className="tb-resp-channel">{r.channel}</span>
                    <span className="tb-resp-time">{r.time}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SUPPORT HOURS */}
        <Reveal>
          <section className="card tb-hours">
            <div className="tb-hour-block">
              <div className="tb-hour-icon" aria-hidden>
                <Icon name="clock" size={22} />
              </div>
              <div className="tb-hour-label">Discord Coverage</div>
              <div className="tb-hour-value">24 / 7</div>
            </div>
            <div className="tb-hour-block">
              <div className="tb-hour-icon" aria-hidden>
                <Icon name="message" size={22} />
              </div>
              <div className="tb-hour-label">Magistrate Hours</div>
              <div className="tb-hour-value">Daily, 9am–11pm UTC</div>
            </div>
            <div className="tb-hour-block">
              <div className="tb-hour-icon" aria-hidden>
                <Icon name="mail" size={22} />
              </div>
              <div className="tb-hour-label">Email Replies</div>
              <div className="tb-hour-value">Mon–Fri</div>
            </div>
          </section>
        </Reveal>

        {/* KNOWLEDGE BASE QUICK LINKS */}
        <section>
          <Reveal className="tb-head">
            <span className="eyebrow">The Archives</span>
            <h2>Knowledge Base Quick Links</h2>
            <p>Most petitions are answered before they are filed. Check the archives first.</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="tb-kb-list">
              {KB_LINKS.map((k) => (
                <Link key={k.q} href={k.href} className="tb-kb-link">
                  <span className="tb-kb-q">{k.q}</span>
                  <Icon name="arrow-right" size={16} className="tb-kb-arrow" />
                </Link>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </SiteLayout>
  );
}
