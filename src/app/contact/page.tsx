import type { Metadata } from 'next';
import { type IconName } from '@/components/ui';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with the Imperium team. The fastest way to reach us is Discord — for support, partnerships, press, and community questions.',
  alternates: { canonical: '/contact' },
};

const CHANNELS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'message',
    title: 'Discord (Fastest)',
    desc: 'The quickest way to reach the team and community. Open a ticket for account or support issues.',
  },
  {
    icon: 'mail',
    title: 'Email',
    desc: 'For partnerships, press, and business inquiries — full details arrive with the launch.',
  },
  {
    icon: 'tag',
    title: 'Support Tickets',
    desc: 'Logged-in players can open a support ticket for account, payment, or in-game issues.',
  },
];

export default function ContactPage() {
  return (
    <RomanPage
      eyebrow="Contact"
      title="Send a"
      titleAccent="Messenger"
      lead="Questions, partnerships, press, or just want to talk? Here is how to reach the Imperium team."
    >
      <RomanFeatureGrid items={CHANNELS} />
    </RomanPage>
  );
}
