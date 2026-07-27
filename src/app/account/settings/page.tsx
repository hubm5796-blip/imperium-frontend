import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Account Settings',
  description:
    'Manage your Imperium account: profile, display name, linked identities, privacy, and notification preferences.',
  alternates: { canonical: '/account/settings' },
};

const SECTIONS = [
  { label: 'Profile & display name', desc: 'Update how you appear across the empire.' },
  { label: 'Linked accounts', desc: 'Manage your connected Discord and Minecraft identities.' },
  { label: 'Privacy', desc: 'Control who can see your stats and activity.' },
  { label: 'Notifications', desc: 'Choose what updates you receive from the realm.' },
];

export default function AccountSettingsPage() {
  return (
    <RomanPage
      eyebrow="Account"
      title="Your"
      titleAccent="preferences"
      lead="Manage your Imperium account. Full settings unlock here once your account is created and linked."
    >
      <section className="card settings-card">
        <h2>Settings categories</h2>
        <ul className="settings-list">
          {SECTIONS.map((s) => (
            <li key={s.label} className="settings-row">
              <div>
                <div className="settings-label">{s.label}</div>
                <div className="settings-desc">{s.desc}</div>
              </div>
              <span className="settings-soon">Soon</span>
            </li>
          ))}
        </ul>
        <Link href="/dashboard" className="btn btn-outline">
          Back to dashboard
        </Link>
      </section>
      <style>{`
        .settings-card { padding: clamp(1.75rem,4vw,2.5rem); }
        .settings-card h2 { font-size: 1.3rem; margin-bottom: 1.25rem; }
        .settings-list { list-style: none; display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem; }
        .settings-row { display: flex; justify-content: space-between; align-items: center; gap: 1rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
        .settings-row:last-child { border-bottom: none; }
        .settings-label { font-weight: 600; color: var(--text); }
        .settings-desc { color: var(--text-muted); font-size: 0.88rem; margin-top: 0.2rem; }
        .settings-soon { font-family: var(--font-mono); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--imperium-gold); border: 1px solid var(--border); padding: 0.25rem 0.6rem; border-radius: 999px; }
      `}</style>
    </RomanPage>
  );
}
