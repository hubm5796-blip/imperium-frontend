import type { Metadata } from 'next';
import { type IconName } from '@/components/ui';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Why Play Imperium',
  description:
    'Why play Imperium? Grind-based progression, a true player economy, skill-based PvP, branching faction story, prestige eras, and persistent cosmetics — with zero pay-to-win.',
  alternates: { canonical: '/why' },
};

const REASONS: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'hammer',
    title: 'Grind Beats Gold',
    desc: 'Money never buys power. Your effort is the only currency that raises your rank — the way prison servers should be.',
  },
  {
    icon: 'landmark',
    title: 'A Theme Done Right',
    desc: 'Climb ten ranks from Plebeian to Imperator, then prestige through eight eras of Roman history. Lore woven through every system.',
  },
  {
    icon: 'scale',
    title: 'A Real Economy',
    desc: 'Four currencies, a player-run marketplace, and prices set entirely by supply and demand. Build a merchant empire.',
  },
  {
    icon: 'swords',
    title: 'Skill-Based PvP',
    desc: 'Balanced arena combat where reflexes and strategy — not your wallet — decide who stands victorious.',
  },
  {
    icon: 'scroll',
    title: 'Choices That Matter',
    desc: 'Four rival factions, branching stories, and multiple endings that lock and unlock content based on your decisions.',
  },
  {
    icon: 'sparkles',
    title: 'Cosmetics That Endure',
    desc: 'Earn cosmetics through achievement and prestige. They carry across eras forever — a trophy case of your journey.',
  },
];

export default function WhyPage() {
  return (
    <RomanPage
      eyebrow="Why Play Here"
      title="A different kind of"
      titleAccent="prison server"
      lead="Imperium exists for players who want their effort to mean something. Here are the reasons the empire is worth your time."
    >
      <RomanFeatureGrid items={REASONS} />
    </RomanPage>
  );
}
