import type { Metadata } from 'next';
import { type IconName } from '@/components/ui';
import RomanPage, { RomanFeatureGrid } from '@/components/RomanPage';

export const metadata: Metadata = {
  title: 'Marketplace',
  description:
    'The Imperium marketplace preview: a player-run trading post where every price is set by supply and demand. Four currencies, zero pay-to-win.',
  alternates: { canonical: '/marketplace' },
};

const FEATURES: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: 'store',
    title: 'Player-Run Stalls',
    desc: 'Set up your own stall and sell what you mine, craft, and loot. Every price is decided by you — not the server.',
  },
  {
    icon: 'trending-up',
    title: 'Dynamic Pricing',
    desc: 'Supply and demand drive a living economy. Watch prices rise and fall as the empire mines and trades.',
  },
  {
    icon: 'coins',
    title: 'Four Currencies',
    desc: 'Trade in Denarius, wield Auctoritas, earn Civitas, and bank Aureus — each earned through different effort.',
  },
  {
    icon: 'shield',
    title: 'No Pay-to-Win',
    desc: 'Nothing in the store grants purchasing power. Wealth flows from work, never from wallets.',
  },
];

export default function MarketplacePage() {
  return (
    <RomanPage
      eyebrow="Marketplace"
      title="The Imperial"
      titleAccent="Trade Post"
      lead="A preview of the player-run marketplace where merchants build empires of their own. Every deal is struck between citizens — never bought from the store."
    >
      <RomanFeatureGrid items={FEATURES} />
    </RomanPage>
  );
}
