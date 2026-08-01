import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';
import { Icon } from '@/components/ui';
import { DISCORD_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Link Discord',
  description:
    'Link your Discord account to Imperium to enable chat integration, role syncing, and a connected community experience.',
  alternates: { canonical: '/account/link-discord' },
};

export default function LinkDiscordPage() {
  return (
    <RomanPage
      eyebrow="Account"
      title="Link your"
      titleAccent="Discord"
      lead="Connect your Discord to sync roles, unlock chat integration, and stay connected with the community across both platforms."
    >
      <section className="card link-card">
        <div className="link-icon" aria-hidden>
          <Icon name="message" size={32} />
        </div>
        <h2>Connect Discord</h2>
        <p>
          Linking is quick and secure. Once your Imperium account is created, you will be able to
          authorize the connection here and your Discord identity will tie directly to your in-game
          citizen.
        </p>
        <div className="link-actions">
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Open Discord
          </a>
          <Link href="/account/settings" className="btn btn-outline">
            Account settings
          </Link>
        </div>
      </section>
      <style>{`
        .link-card { padding: clamp(2rem,5vw,3rem); display:flex; flex-direction:column; align-items:center; text-align:center; gap:0.85rem; }
        .link-icon { font-size: 2.6rem; width: 72px; height: 72px; display:grid; place-items:center; border-radius:50%; background: rgba(212,175,55,0.1); border: 1px solid var(--border); }
        .link-card h2 { font-size: clamp(1.4rem,3vw,1.9rem); }
        .link-card p { color: var(--text-muted); line-height:1.75; max-width: 560px; }
        .link-actions { display:flex; gap:1rem; flex-wrap:wrap; justify-content:center; margin-top:0.5rem; }
      `}</style>
    </RomanPage>
  );
}
