import type { Metadata } from 'next';
import Link from 'next/link';
import RomanPage from '@/components/RomanPage';
import { Icon } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Link Minecraft',
  description:
    'Link your Minecraft Java account to Imperium using a one-time in-game code so your rank, balances, and cosmetics stay tied to your identity.',
  alternates: { canonical: '/account/link-minecraft' },
};

export default function LinkMinecraftPage() {
  return (
    <RomanPage
      eyebrow="Account"
      title="Link your"
      titleAccent="Minecraft"
      lead="Connect your Minecraft Java Edition account so your rank, balances, and cosmetics are tied securely to your identity."
    >
      <section className="card link-card">
        <div className="link-icon" aria-hidden>
          <Icon name="link" size={32} />
        </div>
        <h2>Connect Minecraft</h2>
        <p>
          At launch, you will generate a one-time code here and run a simple in-game command to
          verify ownership. Your Minecraft username and UUID then link permanently to your Imperium
          account.
        </p>
        <div className="link-actions">
          <Link href="/dashboard" className="btn btn-gold">
            Go to dashboard
          </Link>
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
