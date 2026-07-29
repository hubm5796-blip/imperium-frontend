import type { Metadata } from 'next';
import { type IconName } from '@/components/ui';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Server Stats',
  description:
    'Live Imperium server statistics: online players, total citizens, ranks climbed, blocks mined, and the economy in motion — updated as the empire grows.',
  alternates: { canonical: '/stats' },
};

const STATS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'users', title: 'Online Now', desc: 'Citizens currently marching through the empire. Counters go live at launch.' },
  { icon: 'landmark', title: 'Total Citizens', desc: 'Every player who has ever joined the realm, climbing from Plebeian upward.' },
  { icon: 'pickaxe', title: 'Blocks Mined', desc: 'The collective grind of the empire — stone to netherite, block by block.' },
  { icon: 'swords', title: 'Arena Kills', desc: 'Gladiator victories across skill-based PvP seasons and tournaments.' },
];

export default function StatsPage() {
  return (
    <RomanPage
      eyebrow="Server Stats"
      title="The empire by"
      titleAccent="the numbers"
      lead="A live look at the realm once it launches — players online, blocks mined, kills scored, and the economy in motion."
    >
      <RomanFeatureGrid items={STATS} />
    </RomanPage>
  );
}
