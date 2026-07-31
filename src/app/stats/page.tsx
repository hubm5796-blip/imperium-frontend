import type { Metadata } from 'next';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';

export const metadata: Metadata = {
  title: 'Server Stats — The Empire by the Numbers',
  description:
    'Imperium server statistics: feature counts (100 mines, 126 enchants, 22 pets, 50 story chapters), the version support matrix from Java 1.8 to 26.2 plus all Bedrock devices, 45 supported languages, and the system architecture.',
  alternates: { canonical: '/stats' },
};

// ── Feature counts ───────────────────────────────────────────────────────────
const FEATURES: { value: string; label: string; icon: string }[] = [
  { value: '100', label: 'Mines', icon: '⛏️' },
  { value: '126', label: 'Enchantments', icon: '✨' },
  { value: '22', label: 'Pets', icon: '🐺' },
  { value: '50', label: 'Story Chapters', icon: '📜' },
  { value: '65', label: 'Pickaxe Skins', icon: '🗡️' },
  { value: '10', label: 'Gadgets', icon: '🧰' },
  { value: '10', label: 'Ranks (I–X)', icon: '🏛️' },
  { value: '8', label: 'Prestige Eras', icon: '👑' },
  { value: '7', label: 'Crate Tiers', icon: '🎁' },
  { value: '4', label: 'Currencies', icon: '◈' },
  { value: '4', label: 'Factions', icon: '🛡️' },
  { value: '45', label: 'Languages', icon: '🌐' },
];

// ── Java version matrix ──────────────────────────────────────────────────────
const JAVA_VERSIONS: { family: string; span: string }[] = [
  { family: '1.8 – 1.12', span: 'Legacy combat era' },
  { family: '1.13 – 1.16', span: 'Aquatic & Nether updates' },
  { family: '1.17 – 1.20', span: 'Caves & cliffs, wild' },
  { family: '1.21 – 1.25', span: 'Tricky trials, bundles' },
  { family: '1.26 – 26.2', span: 'Current native build' },
];

const BEDROCK_DEVICES: string[] = [
  'Windows 10 / 11',
  'Xbox One',
  'Xbox Series X|S',
  'PlayStation 4',
  'PlayStation 5',
  'Nintendo Switch',
  'Android',
  'iOS / iPadOS',
];

// ── 45 supported languages ───────────────────────────────────────────────────
const LANGUAGES: string[] = [
  'English', 'Español', 'Português', 'Français', 'Deutsch', 'Italiano', 'Nederlands',
  'Polski', 'Русский', 'Українська', 'Türkçe', 'العربية', 'עברית', 'فارسی',
  'हिन्दी', 'বাংলা', 'ਪੰਜਾਬੀ', 'தமிழ்', 'తెలుగు', 'मराठी', 'اردو', '中文 (简体)',
  '中文 (繁體)', '日本語', '한국어', 'Tiếng Việt', 'ไทย', 'Bahasa Indonesia',
  'Bahasa Melayu', 'Tagalog', 'Čeština', 'Slovenčina', 'Slovenščina', 'Magyar',
  'Română', 'Български', 'Српски', 'Hrvatski', 'Bosanski', 'Shqip', 'Ελληνικά',
  'Svenska', 'Norsk', 'Dansk', 'Suomi',
];

// ── System architecture ──────────────────────────────────────────────────────
const ARCH: { layer: string; tech: string; desc: string; icon: string }[] = [
  {
    layer: 'Plugin Core',
    tech: 'Kotlin',
    desc: 'The entire gameplay plugin is written in modern Kotlin for safety, coroutines, and speed.',
    icon: '⚙️',
  },
  {
    layer: 'Server',
    tech: 'Paper 26.2',
    desc: 'High-performance Paper server running the latest native version, accepting every Java client back to 1.8.',
    icon: '🧱',
  },
  {
    layer: 'Persistence',
    tech: 'PostgreSQL',
    desc: 'Durable relational store for player data, balances, ranks, cosmetics, and legion records.',
    icon: '🗄️',
  },
  {
    layer: 'Cache & Leaderboards',
    tech: 'Redis',
    desc: 'In-memory cache powering live leaderboards, rate limits, and fast hot-path reads.',
    icon: '⚡',
  },
  {
    layer: 'Bedrock Crossplay',
    tech: 'Geyser',
    desc: 'Translates every Bedrock device into the Java session so console and mobile players join seamlessly.',
    icon: '🌉',
  },
  {
    layer: 'Web & API',
    tech: 'Next.js',
    desc: 'This site and the dashboard share one data layer with the game server for live stats.',
    icon: '🌐',
  },
];

// Live counters that activate at launch (kept from the original page intent).
const LIVE_COUNTERS: { icon: string; label: string; note: string }[] = [
  { icon: '👥', label: 'Online Now', note: 'Counters go live at launch.' },
  { icon: '🏛️', label: 'Total Citizens', note: 'Every player who has ever joined.' },
  { icon: '⛏️', label: 'Blocks Mined', note: 'The collective grind of the empire.' },
  { icon: '⚔️', label: 'Arena Kills', note: 'Gladiator victories across seasons.' },
];

export default function StatsPage() {
  return (
    <SiteLayout>
      <Styles
        css={`
          .page-head {
            text-align: center;
            max-width: 760px;
            margin: 0 auto 3.5rem;
          }
          .page-title {
            font-size: clamp(2.25rem, 6vw, 3.5rem);
            font-weight: 900;
            margin-bottom: 1rem;
          }
          .page-lead {
            font-size: 1.1rem;
            color: var(--text-muted);
            line-height: 1.75;
          }
          .section {
            max-width: 1080px;
            margin: 0 auto 4.5rem;
          }
          .block-head {
            display: block;
            text-align: center;
            margin-bottom: 2.5rem;
          }
          .block-title {
            font-size: clamp(1.75rem, 4vw, 2.4rem);
            font-weight: 900;
            margin-bottom: 0.6rem;
          }
          .block-sub {
            color: var(--text-muted);
            max-width: 620px;
            margin: 0 auto;
            line-height: 1.7;
          }
          /* Feature count cards */
          .features {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          }
          .feat {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
            padding: 1.5rem;
          }
          .feat-icon { font-size: 1.6rem; line-height: 1; }
          .feat-value {
            font-family: var(--font-mono);
            font-size: 2.4rem;
            font-weight: 600;
            color: var(--imperium-marble);
            line-height: 1;
            background: linear-gradient(135deg, #f5e1a4 0%, var(--imperium-gold) 60%, var(--imperium-gold-dark) 100%);
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .feat-label {
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-muted);
          }
          /* Version matrix */
          .matrix-grid {
            display: grid;
            gap: 1.5rem;
            grid-template-columns: 1.4fr 1fr;
          }
          @media (max-width: 820px) {
            .matrix-grid { grid-template-columns: 1fr; }
          }
          .panel { padding: 1.75rem; }
          .panel-title {
            font-family: var(--font-display);
            font-size: 1.15rem;
            color: var(--imperium-gold);
            margin-bottom: 1.25rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
          }
          .java-list { display: flex; flex-direction: column; gap: 0.6rem; }
          .java-row {
            display: flex;
            align-items: center;
            gap: 0.85rem;
            padding: 0.75rem 0;
            border-bottom: 1px solid rgba(212, 175, 55, 0.08);
          }
          .java-row:last-child { border-bottom: none; }
          .java-ver {
            font-family: var(--font-mono);
            font-weight: 600;
            color: var(--imperium-gold-light);
            min-width: 130px;
          }
          .java-span { color: var(--text-muted); font-size: 0.9rem; }
          .bedrock-note {
            font-size: 0.88rem;
            color: var(--text-muted);
            margin-bottom: 1rem;
            line-height: 1.6;
          }
          .device-grid {
            display: grid;
            gap: 0.6rem;
            grid-template-columns: repeat(2, 1fr);
          }
          .device {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.55rem 0.75rem;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border);
            background: rgba(212, 175, 55, 0.04);
            font-size: 0.88rem;
          }
          .device::before {
            content: '✓';
            color: var(--imperium-gold);
            font-weight: 700;
            font-size: 0.8rem;
          }
          /* Languages */
          .lang-count {
            display: flex;
            align-items: baseline;
            justify-content: center;
            gap: 0.6rem;
            margin-bottom: 1.75rem;
          }
          .lang-num {
            font-family: var(--font-mono);
            font-size: 3rem;
            font-weight: 600;
            color: var(--imperium-gold);
            line-height: 1;
          }
          .lang-label {
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.08em;
            font-size: 0.8rem;
          }
          .lang-grid {
            display: grid;
            gap: 0.55rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
          }
          .lang {
            padding: 0.6rem 0.9rem;
            border: 1px solid var(--border);
            border-radius: var(--radius-sm);
            background: rgba(255, 255, 255, 0.02);
            font-size: 0.92rem;
            color: var(--text);
            text-align: center;
          }
          /* Architecture */
          .arch-grid {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
          }
          .arch {
            display: flex;
            flex-direction: column;
            gap: 0.6rem;
            padding: 1.5rem;
          }
          .arch-top {
            display: flex;
            align-items: center;
            gap: 0.75rem;
          }
          .arch-icon {
            font-size: 1.5rem;
            width: 44px;
            height: 44px;
            display: grid;
            place-items: center;
            border-radius: var(--radius-sm);
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--border);
            flex-shrink: 0;
          }
          .arch-layer {
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-muted);
          }
          .arch-tech {
            font-family: var(--font-display);
            font-size: 1.1rem;
            font-weight: 700;
            color: var(--imperium-gold);
          }
          .arch-desc {
            color: var(--text-muted);
            font-size: 0.92rem;
            line-height: 1.65;
          }
          /* Live counters (pending launch) */
          .live {
            display: grid;
            gap: 1.1rem;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
          }
          .live-card {
            text-align: center;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
          }
          .live-icon { font-size: 1.8rem; }
          .live-label {
            font-family: var(--font-display);
            font-size: 1.05rem;
            color: var(--imperium-gold);
          }
          .live-note { color: var(--text-muted); font-size: 0.85rem; }
          .live-pending {
            font-family: var(--font-mono);
            font-size: 0.72rem;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            color: var(--text-dim);
            margin-top: 0.25rem;
          }
        `}
      />

      {/* Header */}
      <section className="page-head">
        <Reveal>
          <span className="eyebrow">Server Stats</span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="page-title">
            The empire by <span className="text-gradient-gold">the numbers</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="page-lead">
            The scope of the realm at a glance — every mine, every enchant, every supported device.
            Live player counters switch on the moment the gates open.
          </p>
        </Reveal>
      </section>

      {/* Feature counts */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Scope</span>
          <h2 className="block-title">Built to be vast</h2>
          <p className="block-sub">
            Imperium is engineered for thousands of hours of progression. Here is what is waiting
            inside the walls.
          </p>
        </Reveal>
        <div className="features">
          {FEATURES.map((f, i) => (
            <Reveal key={f.label} delay={(i % 4) * 70}>
              <article className="card card-hover feat">
                <span className="feat-icon" aria-hidden>
                  {f.icon}
                </span>
                <span className="feat-value">{f.value}</span>
                <span className="feat-label">{f.label}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Version matrix */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Compatibility</span>
          <h2 className="block-title">One realm, every platform</h2>
          <p className="block-sub">
            Connect with any Java client from 1.8 to 26.2, or join from any Bedrock device through
            Geyser. No one is left outside the gates.
          </p>
        </Reveal>
        <div className="matrix-grid">
          <Reveal>
            <div className="card panel">
              <h3 className="panel-title">⛏️ Java Edition</h3>
              <p className="bedrock-note">
                Native build on Paper 26.2. Every client version below is auto-translated so all
                citizens share one world.
              </p>
              <div className="java-list">
                {JAVA_VERSIONS.map((v) => (
                  <div key={v.family} className="java-row">
                    <span className="java-ver">{v.family}</span>
                    <span className="java-span">{v.span}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="card panel">
              <h3 className="panel-title">📱 Bedrock Edition</h3>
              <p className="bedrock-note">
                Geyser bridges every Bedrock device to the Java server — no extra software on console
                or mobile.
              </p>
              <div className="device-grid">
                {BEDROCK_DEVICES.map((d) => (
                  <span key={d} className="device">
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Languages */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Accessibility</span>
          <h2 className="block-title">A tongue for every citizen</h2>
          <p className="block-sub">
            Chat auto-translates in real time, so the empire speaks as one regardless of where you
            march from.
          </p>
        </Reveal>
        <Reveal>
          <div className="lang-count">
            <span className="lang-num">{LANGUAGES.length}</span>
            <span className="lang-label">Supported Languages</span>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="lang-grid">
            {LANGUAGES.map((l) => (
              <span key={l} className="lang">
                {l}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Architecture */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Under the Hood</span>
          <h2 className="block-title">Forged on a modern stack</h2>
          <p className="block-sub">
            Imperium is built on proven, performant technology chosen to keep the empire stable under
            load for the long grind ahead.
          </p>
        </Reveal>
        <div className="arch-grid">
          {ARCH.map((a, i) => (
            <Reveal key={a.tech} delay={(i % 3) * 80}>
              <article className="card card-hover arch">
                <div className="arch-top">
                  <span className="arch-icon" aria-hidden>
                    {a.icon}
                  </span>
                  <div>
                    <div className="arch-layer">{a.layer}</div>
                    <div className="arch-tech">{a.tech}</div>
                  </div>
                </div>
                <p className="arch-desc">{a.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Live counters (pending launch) */}
      <section className="section">
        <Reveal className="block-head">
          <span className="eyebrow">Live at Launch</span>
          <h2 className="block-title">The pulse of the realm</h2>
          <p className="block-sub">
            These counters wake up the moment the gates open. Follow development in Discord to be
            there on day one.
          </p>
        </Reveal>
        <div className="live">
          {LIVE_COUNTERS.map((c, i) => (
            <Reveal key={c.label} delay={(i % 4) * 70}>
              <div className="card live-card">
                <span className="live-icon" aria-hidden>
                  {c.icon}
                </span>
                <span className="live-label">{c.label}</span>
                <span className="live-note">{c.note}</span>
                <span className="live-pending">— pending launch —</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
