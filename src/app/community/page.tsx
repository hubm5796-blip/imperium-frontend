import type { Metadata } from 'next';
import Link from 'next/link';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';
import { Icon, type IconName } from '@/components/ui';
import {
  DISCORD_URL,
  TWITTER_URL,
  YOUTUBE_URL,
  TIKTOK_URL,
  FACEBOOK_URL,
  TWITCH_URL,
  INSTAGRAM_URL,
  REDDIT_URL,
} from '@/lib/site';

export const metadata: Metadata = {
  title: 'Community, Join the Legion of ImperiumMC',
  description:
    'The Imperium community hub: join the Discord, meet the staff (Owner, Moderator, Builder, Helper), track live member stats, see the festival and tournament calendar, read the rules, and follow us on TikTok, YouTube, and Twitter.',
  alternates: { canonical: '/community' },
};

interface Staff {
  role: string;
  name: string;
  glyph: string;
  accent: string;
  blurb: string;
}

const STAFF: Staff[] = [
  { role: 'Owner', name: 'Dominus', glyph: '\u262A', accent: '#f5e1a4', blurb: 'Founder of the empire. Forges the vision and the code.' },
  { role: 'Moderator', name: 'Praefectus', glyph: '\u262D', accent: '#e0533a', blurb: 'Keeps the peace in the forums and the arena alike.' },
  { role: 'Builder', name: 'Architectus', glyph: '\u262F', accent: '#3f74c4', blurb: 'Raises the marble temples, forums, and dungeons of Rome.' },
  { role: 'Helper', name: 'Adiutor', glyph: '\u2629', accent: '#17b978', blurb: 'Guides newcomers from their first denarius to first rank-up.' },
];

interface Event {
  month: string;
  title: string;
  type: string;
  desc: string;
  icon: IconName;
}

const EVENTS: Event[] = [
  { month: 'Launch Week', title: 'Saturnalia Festival', type: 'Festival', desc: 'The capital rethemes for a week of gifts, games, and rare cosmetic drops.', icon: 'gift' },
  { month: 'Monthly', title: 'Arena Tournament', type: 'Tournament', desc: 'ELO-ranked gladiator brackets with civic glory and seasonal rewards on the line.', icon: 'swords' },
  { month: 'Bi-Weekly', title: 'Legion Build Jam', type: 'Community Build', desc: 'Teams race to erect a themed monument. Winners earn permanent display in the forum.', icon: 'landmark' },
  { month: 'Seasonal', title: 'Lemuria & Lupercalia', type: 'Seasonal Festival', desc: 'Rotating holiday festivals each retheme the world with unique quests and cosmetics.', icon: 'sparkles' },
];

const STATS: { value: string; label: string; icon: IconName }[] = [
  { value: 'Coming at launch', label: 'Citizens', icon: 'users' },
  { value: 'Coming at launch', label: 'Online Now', icon: 'trending-up' },
  { value: 'Coming at launch', label: 'Messages', icon: 'message' },
];

const RULES: { title: string; desc: string }[] = [
  { title: 'Respect the Republic', desc: 'No harassment, hate, or toxicity. Every citizen deserves dignity in the forums and the arena.' },
  { title: 'No Cheats or Exploits', desc: 'Hacked clients, macros, and exploits earn a permanent ban. Skill, not scripts, wins glory.' },
  { title: 'Keep Trade Honest', desc: 'No scams, no market manipulation. The player economy thrives only on fair dealing.' },
  { title: 'English & Common Tongues', desc: 'Auto-translation spans 45 languages, but keep public chat readable and on-topic.' },
];

const SOCIALS: { name: string; handle: string; href: string; icon: IconName; accent: string }[] = [
  { name: 'TikTok', handle: '@playimperium_mc', href: TIKTOK_URL, icon: 'sparkles', accent: '#ff0050' },
  { name: 'YouTube', handle: '@PlayImperiumMC', href: YOUTUBE_URL, icon: 'star', accent: '#ff0000' },
  { name: 'Twitter', handle: '@PlayImperiumMC', href: TWITTER_URL, icon: 'message', accent: '#1d9bf0' },
  { name: 'Instagram', handle: '@playimperium_mc', href: INSTAGRAM_URL, icon: 'palette', accent: '#e1306c' },
  { name: 'Facebook', handle: 'Imperium MC', href: FACEBOOK_URL, icon: 'users', accent: '#1877f2' },
  { name: 'Twitch', handle: 'playimperiummc', href: TWITCH_URL, icon: 'activity', accent: '#9146ff' },
  { name: 'Reddit', handle: 'r/ImperiumMC', href: REDDIT_URL, icon: 'megaphone', accent: '#ff4500' },
];

const CSS = `
.cm-page { display: flex; flex-direction: column; gap: clamp(2.5rem, 6vw, 4.5rem); }

/* ---- Hero ---- */
.cm-hero { text-align: center; padding-block: clamp(1rem, 3vw, 2rem) 0; }
.cm-hero-inner { max-width: 760px; margin: 0 auto; }
.cm-title { font-size: clamp(2.4rem, 7vw, 4rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.1rem; text-shadow: 0 8px 40px rgba(0,0,0,.5); }
.cm-lead { font-size: clamp(1rem, 2vw, 1.2rem); color: var(--text-muted); line-height: 1.75; }

/* ---- Discord showcase ---- */
.cm-discord { position: relative; border-radius: var(--radius-xl); overflow: hidden; border: 1px solid var(--border-strong); padding: clamp(2rem, 5vw, 3.5rem); display: grid; grid-template-columns: 1.4fr 1fr; gap: 2rem; align-items: center; isolation: isolate; }
.cm-discord::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(ellipse 60% 90% at 80% 50%, rgba(88,101,242,.22), transparent 60%), linear-gradient(135deg, rgba(139,0,0,.12), transparent 55%); }
.cm-discord-eyebrow { font-family: var(--font-display); font-size: .72rem; font-weight: 600; letter-spacing: .25em; text-transform: uppercase; color: var(--imperium-gold); display: block; margin-bottom: .75rem; }
.cm-discord h2 { font-size: clamp(1.6rem, 3.5vw, 2.3rem); font-weight: 900; margin-bottom: .85rem; }
.cm-discord p { color: var(--text); opacity: .9; line-height: 1.7; margin-bottom: 1.5rem; }
.cm-discord-glyph { display: grid; place-items: center; font-size: 5rem; color: #5865f2; filter: drop-shadow(0 0 24px rgba(88,101,242,.5)); }
@media (max-width: 720px) { .cm-discord { grid-template-columns: 1fr; text-align: center; } .cm-discord-glyph { font-size: 3.5rem; } }

/* ---- Stats ---- */
.cm-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; }
.cm-stat { text-align: center; padding: 1.75rem 1rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); position: relative; overflow: hidden; transition: var(--transition); }
.cm-stat::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent); opacity: .6; }
.cm-stat:hover { border-color: var(--border-strong); transform: translateY(-4px); }
.cm-stat-icon { color: var(--imperium-gold); margin-bottom: .6rem; display: inline-flex; }
.cm-stat-num { font-family: var(--font-display); font-size: clamp(1.8rem, 4vw, 2.6rem); font-weight: 900; background: linear-gradient(135deg,#f5e1a4,var(--imperium-gold)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1; }
/* Text placeholders (e.g. "Coming at launch") shrink to fit instead of overflowing. */
.cm-stat-num.is-text { font-size: clamp(.85rem, 2vw, 1.2rem); line-height: 1.3; padding-inline: .25rem; }
.cm-stat-lbl { margin-top: .4rem; font-size: .74rem; text-transform: uppercase; letter-spacing: .1em; color: var(--text-muted); }
@media (max-width: 640px) { .cm-stats { grid-template-columns: 1fr; } }

/* ---- Section head ---- */
.cm-head { max-width: 640px; margin: 0 auto 2.5rem; text-align: center; }
.cm-head h2 { font-size: clamp(1.7rem, 4vw, 2.4rem); font-weight: 900; margin-bottom: .75rem; }
.cm-head p { color: var(--text-muted); line-height: 1.7; }

/* ---- Staff ---- */
.cm-staff { display: grid; gap: 1.4rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
.cm-member { display: flex; flex-direction: column; align-items: center; text-align: center; gap: .6rem; padding: 2rem 1.5rem; background: linear-gradient(180deg, rgba(26,25,23,.7), rgba(18,18,18,.6)); border: 1px solid var(--border); border-radius: var(--radius-lg); position: relative; overflow: hidden; transition: var(--transition); }
.cm-member::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; background: var(--staff-accent); opacity: .7; }
.cm-member:hover { transform: translateY(-6px); border-color: var(--staff-accent); box-shadow: 0 24px 56px -20px rgba(0,0,0,.8); }
.cm-avatar { width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; font-size: 2.2rem; color: var(--staff-accent); background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--staff-accent) 22%, transparent), color-mix(in srgb, var(--staff-accent) 6%, transparent)); border: 2px solid var(--staff-accent); box-shadow: 0 0 24px color-mix(in srgb, var(--staff-accent) 30%, transparent); }
.cm-role { font-family: var(--font-display); font-size: .68rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: var(--staff-accent); }
.cm-name { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--imperium-gold); }
.cm-blurb { color: var(--text-muted); font-size: .85rem; line-height: 1.6; }

/* ---- Events ---- */
.cm-events { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); }
.cm-event { padding: 1.6rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); backdrop-filter: blur(12px); display: flex; flex-direction: column; gap: .65rem; transition: var(--transition); }
.cm-event:hover { border-color: var(--border-strong); transform: translateY(-4px); box-shadow: 0 18px 40px -20px rgba(212,175,55,.35); }
.cm-event-top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.cm-event-icon { width: 44px; height: 44px; display: grid; place-items: center; border-radius: var(--radius-sm); background: rgba(212,175,55,.1); border: 1px solid var(--border); color: var(--imperium-gold); }
.cm-event-type { font-family: var(--font-display); font-size: .64rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--imperium-gold-light); padding: .25rem .7rem; border: 1px solid var(--border); border-radius: 999px; }
.cm-event-month { font-family: var(--font-mono); font-size: .74rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: .08em; }
.cm-event-title { font-size: 1.1rem; font-weight: 700; }
.cm-event-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.65; }

/* ---- Rules ---- */
.cm-rules { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); }
.cm-rule { display: flex; gap: 1rem; align-items: flex-start; padding: 1.4rem 1.5rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); }
.cm-rule-num { flex-shrink: 0; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: rgba(212,175,55,.12); border: 1px solid var(--border-strong); font-family: var(--font-display); font-weight: 800; font-size: .85rem; color: var(--imperium-gold); }
.cm-rule-title { font-size: 1rem; font-weight: 700; margin-bottom: .25rem; color: var(--imperium-gold); }
.cm-rule-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.6; }

/* ---- Socials ---- */
.cm-socials { display: grid; gap: 1.1rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); }
.cm-social { display: flex; align-items: center; gap: 1rem; padding: 1.4rem 1.5rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); transition: var(--transition); position: relative; overflow: hidden; }
.cm-social::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--soc-accent); opacity: .7; }
.cm-social:hover { transform: translateY(-4px); border-color: var(--soc-accent); box-shadow: 0 18px 40px -20px color-mix(in srgb, var(--soc-accent) 50%, transparent); }
.cm-social-icon { width: 46px; height: 46px; flex-shrink: 0; display: grid; place-items: center; border-radius: var(--radius-sm); background: color-mix(in srgb, var(--soc-accent) 14%, transparent); border: 1px solid color-mix(in srgb, var(--soc-accent) 30%, transparent); color: var(--soc-accent); }
.cm-social-name { font-family: var(--font-display); font-weight: 700; font-size: 1.05rem; color: var(--imperium-gold); }
.cm-social-handle { font-family: var(--font-mono); font-size: .82rem; color: var(--text-muted); }
`;

export default function CommunityPage() {
  return (
    <SiteLayout width="wide">
      <Styles css={CSS} />
      <div className="cm-page">
        {/* HERO */}
        <section className="cm-hero">
          <div className="cm-hero-inner">
            <Reveal>
              <span className="eyebrow">The Legion Awaits</span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="cm-title">
                Join the <span className="text-gradient-gold">Legion</span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="cm-lead">
                Imperium is built with its community, not just for it. Shape development with your
                votes, compete in arena nights and build jams, and find your place among the citizens
                of Rome. The legion marches together &mdash; and there is a place in the ranks for you.
              </p>
            </Reveal>
          </div>
        </section>

        {/* DISCORD SHOWCASE */}
        <Reveal>
          <section className="cm-discord">
            <div>
              <span className="cm-discord-eyebrow">The Forum of Rome</span>
              <h2>Our Discord is the heart of the empire</h2>
              <p>
                The fastest way to reach the team, vote on cosmetics, debate balance, find a legion,
                and get launch access. Thousands of citizens already gather here &mdash; open a ticket,
                ask a question, or just say hello.
              </p>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold btn-glow"
              >
                Join the Discord
              </a>
            </div>
            <div className="cm-discord-glyph" aria-hidden>
              <Icon name="message" size={88} />
            </div>
          </section>
        </Reveal>

        {/* STATS */}
        <Reveal>
          <section className="cm-stats">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 70} className="cm-stat">
                <span className="cm-stat-icon" aria-hidden>
                  <Icon name={s.icon} size={26} />
                </span>
                <div className={`cm-stat-num${s.value.length > 4 ? ' is-text' : ''}`}>{s.value}</div>
                <div className="cm-stat-lbl">{s.label}</div>
              </Reveal>
            ))}
          </section>
        </Reveal>

        {/* STAFF */}
        <section>
          <Reveal className="cm-head">
            <span className="eyebrow">The Magistrates</span>
            <h2>Meet the Staff</h2>
            <p>The team forging the empire and keeping the peace &mdash; from the founding owner to the helpers guiding newcomers.</p>
          </Reveal>
          <div className="cm-staff">
            {STAFF.map((m, i) => (
              <Reveal key={m.role} delay={i * 70} style={{ ['--staff-accent' as string]: m.accent }}>
                <article className="cm-member">
                  <div className="cm-avatar" aria-hidden>{m.glyph}</div>
                  <span className="cm-role">{m.role}</span>
                  <span className="cm-name">{m.name}</span>
                  <p className="cm-blurb">{m.blurb}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EVENTS */}
        <section>
          <Reveal className="cm-head">
            <span className="eyebrow">The Calendar</span>
            <h2>Upcoming Events</h2>
            <p>From the Saturnalia festival to monthly arena tournaments and bi-weekly build jams &mdash; there is always glory to be won.</p>
          </Reveal>
          <div className="cm-events">
            {EVENTS.map((e, i) => (
              <Reveal key={e.title} delay={i * 70}>
                <article className="cm-event">
                  <div className="cm-event-top">
                    <div className="cm-event-icon" aria-hidden>
                      <Icon name={e.icon} size={22} />
                    </div>
                    <span className="cm-event-type">{e.type}</span>
                  </div>
                  <span className="cm-event-month">{e.month}</span>
                  <h3 className="cm-event-title">{e.title}</h3>
                  <p className="cm-event-desc">{e.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* RULES */}
        <section>
          <Reveal className="cm-head">
            <span className="eyebrow">The Lex Imperia</span>
            <h2>Community Rules</h2>
            <p>Four pillars keep the empire fair, friendly, and free. Break them and face the judgment of the magistrates.</p>
          </Reveal>
          <div className="cm-rules">
            {RULES.map((r, i) => (
              <Reveal key={r.title} delay={i * 70}>
                <div className="cm-rule">
                  <span className="cm-rule-num">{i + 1}</span>
                  <div>
                    <h3 className="cm-rule-title">{r.title}</h3>
                    <p className="cm-rule-desc">{r.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SOCIALS */}
        <section>
          <Reveal className="cm-head">
            <span className="eyebrow">Follow the Standard</span>
            <h2>Across the Realm</h2>
            <p>Watch build showcases, tournament highlights, and dev updates wherever you march.</p>
          </Reveal>
          <div className="cm-socials">
            {SOCIALS.map((s, i) => (
              <Reveal key={s.name} delay={i * 70} style={{ ['--soc-accent' as string]: s.accent }}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cm-social"
                  aria-label={`${s.name}, ${s.handle}`}
                >
                  <span className="cm-social-icon" aria-hidden>
                    <Icon name={s.icon} size={22} />
                  </span>
                  <span>
                    <span className="cm-social-name">{s.name}</span>
                    <br />
                    <span className="cm-social-handle">{s.handle}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CTA */}
        <Reveal>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Ready to swear allegiance to a legion?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                Join the Legion
              </a>
              <Link href="/roadmap" className="btn btn-outline">
                See the Roadmap
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
