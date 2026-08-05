import type { Metadata } from 'next';
import LeaderboardsClient from './LeaderboardsClient';

export const metadata: Metadata = {
  title: 'Leaderboards — Hall of the Empire',
  description:
    'Live Imperium MC leaderboards: top Denarius earners, most blocks mined, highest prestige, and longest playtime. See who rules the Rome-themed OP prison server.',
  alternates: { canonical: '/leaderboards' },
};

export default function LeaderboardsPage() {
  return <LeaderboardsClient />;
}
