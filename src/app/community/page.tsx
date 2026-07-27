import type { Metadata } from 'next';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Community',
  description:
    'The Imperium community: a player-driven Rome-themed Minecraft server where you vote on cosmetics, debate balance, and shape the launch.',
  alternates: { canonical: '/community' },
};

const PILLARS = [
  {
    icon: '🏛',
    title: 'Player-Driven Design',
    desc: 'Vote on cosmetics, debate balance, and influence the story before and after launch.',
  },
  {
    icon: '⚔',
    title: 'Events & Tournaments',
    desc: 'Regular arena nights, building contests, and seasonal community events with rewards.',
  },
  {
    icon: '📜',
    title: 'Transparent Roadmap',
    desc: 'A public development roadmap so you always know what is being forged next.',
  },
  {
    icon: '🤝',
    title: 'Helpful Veterans',
    desc: 'A welcoming legion of players happy to guide newcomers from Plebeian to Imperator.',
  },
];

export default function CommunityPage() {
  return (
    <RomanPage
      eyebrow="Community"
      title="Join the"
      titleAccent="Legion"
      lead="Imperium is built with its community, not just for it. Shape development, compete in events, and find your place among the citizens of Rome."
    >
      <RomanFeatureGrid items={PILLARS} />
    </RomanPage>
  );
}
