'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Icon, type IconName } from '@/components/ui';
import SiteLayout from '@/components/SiteLayout';
import Reveal from '@/components/Reveal';
import Styles from '@/components/Styles';

const ERROR_MESSAGES: Record<string, string> = {
  missing_code: 'The login request was incomplete. Please try again.',
  missing_session: 'The login session was incomplete. Please try again.',
  token_failed: 'Discord did not grant a token. Please try again.',
  user_failed: 'We could not fetch your Discord profile. Please try again.',
  callback_failed: 'Discord login failed on the server. Please try again.',
  exchange_failed: 'Your login session expired. Please try again.',
  backend_unreachable: 'Could not reach the login server. Please try again shortly.',
  oauth_denied: 'Discord authorization was cancelled.',
  discord_not_linked:
    'This Discord account isn’t linked to a Minecraft account yet. Run /webcode in-game and use that code to sign in first — Discord login only works once your accounts are linked.',
  // These two indicate a server-side misconfiguration rather than a user error —
  // surface them distinctly so staff know it's not a user-side flake.
  state_mismatch: 'Login session expired. Please try again.',
  server_config: 'Login is misconfigured on the server. Please contact staff.',
};

/* Benefits of linking your account — the "why sign in" pitch. */
const BENEFITS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'landmark',
    title: 'Your Imperial Profile',
    desc: 'See your rank, prestige, and the full record of your ascent through every prestige cycle.',
  },
  {
    icon: 'settings',
    title: 'The Citizen Dashboard',
    desc: 'Track balances, quests, friends, and legions in one place. Manage everything tied to your empire.',
  },
  {
    icon: 'trophy',
    title: 'Leaderboards & Glory',
    desc: 'Watch your name climb the ranks against every other citizen. Compare stats, KD, and wealth.',
  },
  {
    icon: 'palette',
    title: 'Cosmetics Management',
    desc: 'Equip trails, hats, and kill effects. Your collection carries across all 8 eras.',
  },
];

const PRIVACY_POINTS: string[] = [
  'Your Discord user ID and username',
  'Your avatar (for your profile picture)',
  'Nothing else — no messages, no servers, no friends list',
];

function CodeLoginForm() {
  const { loginWithCode } = useAuth();
  const router = useRouter();
  const [digits, setDigits] = useState('');
  const [pending, setPending] = useState(false);
  const [codeError, setCodeError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (digits.length !== 6) return;
    setPending(true);
    setCodeError(null);
    try {
      await loginWithCode(digits);
      router.push('/dashboard');
    } catch (err) {
      setCodeError(err instanceof Error ? err.message : 'Invalid or expired code.');
      setPending(false);
    }
  }

  return (
    <form onSubmit={submit} className="lg-code-form">
      <p className="lg-code-instructions">
        Run <code>/webcode</code> in-game to get a 6-digit code. It&apos;s valid for 15 minutes.
      </p>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        maxLength={6}
        autoComplete="one-time-code"
        placeholder="000000"
        className="lg-code-input"
        value={digits}
        onChange={(e) => setDigits(e.target.value.replace(/\D/g, '').slice(0, 6))}
      />
      {codeError ? (
        <div className="lg-error" role="alert">
          {codeError}
        </div>
      ) : null}
      <button type="submit" className="btn btn-gold lg-code-submit" disabled={digits.length !== 6 || pending}>
        {pending ? 'Signing in…' : 'Sign In'}
      </button>
    </form>
  );
}

function LoginCard() {
  const { loginWithDiscord } = useAuth();
  const searchParams = useSearchParams();
  const errorCode = searchParams.get('error');
  const from = searchParams.get('from');
  const error = errorCode ? ERROR_MESSAGES[errorCode] ?? 'Login failed. Please try again.' : null;
  const [mode, setMode] = useState<'discord' | 'code'>('discord');

  return (
    <div className="lg-card card">
      <div className="lg-mark" aria-hidden>
        <span className="lg-mark-glyph">⚜</span>
      </div>
      <h1 className="lg-title">
        Enter the <span className="text-gradient-gold">Empire</span>
      </h1>
      <p className="lg-sub">
        Sign in with Discord, or with a code generated in-game &mdash; whichever&apos;s handy.
      </p>

      <div className="lg-mode-toggle" role="tablist" aria-label="Sign-in method">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'discord'}
          className={`lg-mode-btn ${mode === 'discord' ? 'active' : ''}`}
          onClick={() => setMode('discord')}
        >
          Discord
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'code'}
          className={`lg-mode-btn ${mode === 'code' ? 'active' : ''}`}
          onClick={() => setMode('code')}
        >
          <Icon name="pickaxe" size={14} /> In-Game Code
        </button>
      </div>

      {error ? (
        <div className="lg-error" role="alert">
          {error}
        </div>
      ) : null}

      {mode === 'discord' ? (
        <button onClick={loginWithDiscord} className="btn lg-discord">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden>
            <path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
          </svg>
          Continue with Discord
        </button>
      ) : (
        <CodeLoginForm />
      )}

      {from ? (
        <p className="lg-from">You need to sign in to view that page.</p>
      ) : null}

      <div className="lg-divider">
        <span className="divider-laurel-mark" aria-hidden>❦</span>
      </div>

      <Link href="/" className="btn btn-outline lg-guest">
        <Icon name="arrow-left" size={18} />
        Browse as a Guest
      </Link>
      <p className="lg-guest-note">
        Prefer to look around first? Explore features, the economy, and ranks without linking a
        thing &mdash; sign in whenever you are ready.
      </p>
    </div>
  );
}

const CSS = `
.lg-shell { min-height: 100vh; position: relative; overflow: hidden; }
.lg-shell-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  max-width: 1180px;
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 6rem) 1.5rem;
}
@media (max-width: 920px) {
  .lg-shell-inner { grid-template-columns: 1fr; padding-top: clamp(2.5rem, 6vw, 4rem); }
}

/* Ambient background — gold + blood glows matching the landing page */
.lg-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(ellipse 60% 50% at 30% 0%, rgba(212, 175, 55, 0.12), transparent 60%),
    radial-gradient(ellipse 40% 35% at 90% 100%, rgba(139, 0, 0, 0.1), transparent 60%),
    radial-gradient(ellipse 40% 35% at 0% 80%, rgba(212, 175, 55, 0.06), transparent 60%);
}
.lg-grain {
  position: absolute;
  inset: 0;
  z-index: 0;
  opacity: 0.12;
  pointer-events: none;
  background-image:
    repeating-linear-gradient(125deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(55deg, rgba(0,0,0,0.05) 0 1px, transparent 1px 4px);
  mix-blend-mode: overlay;
}

/* ---- Left column: benefits pitch ---- */
.lg-pitch { display: flex; flex-direction: column; gap: 1.5rem; }
.lg-pitch-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--imperium-gold);
  padding: 0.5rem 1rem;
  border: 1px solid var(--border-strong);
  border-radius: 999px;
  background: rgba(18, 18, 18, 0.55);
  backdrop-filter: blur(8px);
  align-self: flex-start;
}
.lg-pitch-eyebrow::before {
  content: '';
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--imperium-gold);
  box-shadow: 0 0 10px var(--imperium-gold);
}
.lg-pitch-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 900;
  line-height: 1.08;
  text-shadow: 0 8px 40px rgba(0,0,0,.5);
}
.lg-pitch-lead {
  font-size: 1.05rem;
  color: var(--text-muted);
  line-height: 1.75;
  max-width: 480px;
}
.lg-benefits {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr));
  margin-top: .5rem;
}
.lg-benefit {
  padding: 1.25rem;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  backdrop-filter: blur(12px);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}
.lg-benefit::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--imperium-gold), transparent);
  opacity: 0.5;
  transition: opacity var(--transition);
}
.lg-benefit:hover {
  transform: translateY(-4px);
  border-color: var(--border-strong);
  box-shadow: 0 18px 40px -20px rgba(0,0,0,.8);
}
.lg-benefit:hover::before { opacity: 1; }
.lg-benefit-icon {
  width: 42px; height: 42px;
  display: grid; place-items: center;
  border-radius: var(--radius-sm);
  background: rgba(212,175,55,.1);
  border: 1px solid var(--border);
  color: var(--imperium-gold);
  margin-bottom: .85rem;
}
.lg-benefit-title {
  font-family: var(--font-display);
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--imperium-gold);
  margin-bottom: .35rem;
}
.lg-benefit-desc { color: var(--text-muted); font-size: .88rem; line-height: 1.6; }

/* ---- Right column: login card ---- */
.lg-card {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 460px;
  margin: 0 auto;
  padding: clamp(2rem, 4vw, 2.75rem);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  border-color: var(--border-strong);
  background: linear-gradient(180deg, rgba(26,25,23,.78), rgba(18,18,18,.7));
}
.lg-mark {
  width: 64px; height: 64px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(212,175,55,.2), rgba(212,175,55,.05));
  border: 1px solid var(--border-strong);
  margin-bottom: 1.1rem;
  box-shadow: 0 0 24px rgba(212,175,55,.18);
}
.lg-mark-glyph {
  font-size: 2rem;
  color: var(--imperium-gold);
  line-height: 1;
}
.lg-title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 4vw, 2.3rem);
  font-weight: 900;
  margin-bottom: .6rem;
}
.lg-sub {
  color: var(--text-muted);
  font-size: .95rem;
  line-height: 1.65;
  margin-bottom: 1.75rem;
  max-width: 340px;
}
.lg-error {
  width: 100%;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #fca5a5;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.88rem;
  margin-bottom: 1.25rem;
}
.lg-mode-toggle {
  display: flex;
  width: 100%;
  gap: 0.4rem;
  padding: 0.3rem;
  margin-bottom: 1.25rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}
.lg-mode-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.55rem 0.75rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
  border-radius: calc(var(--radius-md) - 4px);
  transition: var(--transition);
}
.lg-mode-btn.active {
  background: rgba(212, 175, 55, 0.12);
  color: var(--imperium-gold);
}
.lg-code-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}
.lg-code-instructions {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.6;
}
.lg-code-instructions code {
  background: rgba(212, 175, 55, 0.12);
  color: var(--imperium-gold);
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-family: var(--font-mono);
}
.lg-code-input {
  width: 100%;
  padding: 1rem;
  font-size: 1.6rem;
  font-family: var(--font-mono);
  text-align: center;
  letter-spacing: 0.5rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  color: var(--imperium-marble);
}
.lg-code-input:focus {
  outline: none;
  border-color: var(--imperium-gold);
}
.lg-code-submit {
  width: 100%;
  min-height: 52px;
  font-size: 1.02rem;
}
.lg-discord {
  width: 100%;
  background: linear-gradient(135deg, #5865f2, #4752c4);
  color: #fff;
  font-weight: 700;
  font-size: 1.05rem;
  padding: 1rem 1.5rem;
  min-height: 56px;
  box-shadow: 0 8px 24px -8px rgba(88, 101, 242, 0.5);
}
.lg-discord:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 36px -8px rgba(88, 101, 242, 0.65);
}
.lg-from {
  margin-top: 1rem;
  font-size: .85rem;
  color: var(--imperium-gold-light);
}
.lg-divider {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 1.5rem 0 .25rem;
  color: var(--imperium-gold-dark);
}
.lg-divider::before, .lg-divider::after {
  content: '';
  height: 1px;
  flex: 1;
  background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
}
.lg-guest {
  width: 100%;
}
.lg-guest-note {
  margin-top: .9rem;
  font-size: .8rem;
  color: var(--text-dim);
  max-width: 320px;
  line-height: 1.55;
}

/* ---- Privacy panel (below the two columns) ---- */
.lg-privacy {
  max-width: 980px;
  margin: 0 auto;
  padding: clamp(1.75rem, 4vw, 2.5rem);
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1.5rem;
  align-items: center;
}
@media (max-width: 720px) { .lg-privacy { grid-template-columns: 1fr; text-align: center; } }
.lg-privacy-icon {
  width: 56px; height: 56px;
  display: grid; place-items: center;
  border-radius: var(--radius-md);
  background: rgba(212,175,55,.1);
  border: 1px solid var(--border-strong);
  color: var(--imperium-gold);
}
.lg-privacy-body h2 {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--imperium-gold);
  margin-bottom: .4rem;
}
.lg-privacy-intro {
  color: var(--text-muted);
  font-size: .92rem;
  line-height: 1.65;
  margin-bottom: .85rem;
}
.lg-privacy-list {
  display: flex;
  flex-direction: column;
  gap: .4rem;
}
.lg-privacy-item {
  display: flex;
  align-items: center;
  gap: .6rem;
  font-size: .9rem;
  color: var(--text);
}
.lg-privacy-tick {
  flex-shrink: 0;
  width: 20px; height: 20px;
  display: grid; place-items: center;
  border-radius: 50%;
  background: rgba(212,175,55,.15);
  color: var(--imperium-gold);
}
@media (max-width: 720px) { .lg-privacy-item { justify-content: center; } }
`;

export default function LoginPage() {
  return (
    <SiteLayout>
      <Styles css={CSS} />
      <div className="lg-shell">
        <div className="lg-bg" aria-hidden />
        <div className="lg-grain" aria-hidden />

        <div className="lg-shell-inner">
          {/* LEFT: benefits pitch */}
          <div className="lg-pitch">
            <Reveal>
              <span className="lg-pitch-eyebrow">Become a Citizen</span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="lg-pitch-title">
                Why link your <span className="text-gradient-gold">account?</span>
              </h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="lg-pitch-lead">
                Linking Discord unlocks the heart of Imperium &mdash; your persistent identity
                across every device and prestige. No account, no problem: you can still play.
                But a citizen gets the full empire.
              </p>
            </Reveal>
            <div className="lg-benefits">
              {BENEFITS.map((b, i) => (
                <Reveal key={b.title} delay={300 + i * 70}>
                  <article className="lg-benefit">
                    <div className="lg-benefit-icon" aria-hidden>
                      <Icon name={b.icon} size={22} />
                    </div>
                    <h3 className="lg-benefit-title">{b.title}</h3>
                    <p className="lg-benefit-desc">{b.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT: login card */}
          <Reveal delay={150}>
            <Suspense fallback={null}>
              <LoginCard />
            </Suspense>
          </Reveal>
        </div>

        {/* PRIVACY reassurance */}
        <Reveal delay={120}>
          <section className="card lg-privacy">
            <div className="lg-privacy-icon" aria-hidden>
              <Icon name="shield" size={26} />
            </div>
            <div className="lg-privacy-body">
              <h2>Your privacy, guarded like the treasury</h2>
              <p className="lg-privacy-intro">
                We request the absolute minimum from Discord. When you link your account, we only
                ever see:
              </p>
              <div className="lg-privacy-list">
                {PRIVACY_POINTS.map((p) => (
                  <span key={p} className="lg-privacy-item">
                    <span className="lg-privacy-tick" aria-hidden>
                      <Icon name="check" size={12} />
                    </span>
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </SiteLayout>
  );
}
