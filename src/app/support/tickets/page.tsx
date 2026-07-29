import type { Metadata } from 'next';
import { type IconName } from '@/components/ui';
import Link from 'next/link';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Support',
  description:
    'Imperium support: open a ticket for account, payment, or in-game issues. Browse common topics and reach the team for help.',
  alternates: { canonical: '/support/tickets' },
};

const TOPICS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'link', title: 'Account & Linking', desc: 'Trouble linking Discord or Minecraft, or login issues.' },
  { icon: 'credit-card', title: 'Store & Payments', desc: 'Questions about cosmetics, charges, or store purchases.' },
  { icon: 'swords', title: 'In-Game Issues', desc: 'Report bugs, exploits, or rule-breaking behavior.' },
  { icon: 'help', title: 'General Questions', desc: 'Anything else — progression, the economy, or how the server works.' },
];

export default function SupportTicketsPage() {
  return (
    <RomanPage
      eyebrow="Support"
      title="How can the"
      titleAccent="Senate help?"
      lead="Open a support ticket and our team will get you sorted. Choose a category below once tickets go live at launch."
    >
      <RomanFeatureGrid items={TOPICS} />
      <section className="card support-cta">
        <span className="chip">Fastest</span>
        <h2>Need an answer right now?</h2>
        <p>
          For the quickest response, hop into Discord and open a ticket there — the community and
          staff are most active there while we finish the in-site support system.
        </p>
        <Link href="/contact" className="btn btn-outline">
          Other ways to reach us
        </Link>
      </section>
      <style>{`
        .support-cta { padding: clamp(2rem,5vw,3rem); display:flex; flex-direction:column; gap:0.85rem; align-items:flex-start; }
        .support-cta h2 { font-size: clamp(1.4rem,3vw,1.9rem); }
        .support-cta p { color: var(--text-muted); line-height: 1.75; max-width: 620px; }
      `}</style>
    </RomanPage>
  );
}
