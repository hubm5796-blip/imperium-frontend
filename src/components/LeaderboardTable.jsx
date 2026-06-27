'use client';

import Link from 'next/link';
import { colors } from '@/theme/design-system';

export function LeaderboardTable({ players = [] }) {
  const formatMoney = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr
            style={{
              backgroundColor: `rgba(212, 175, 55, 0.08)`,
              borderBottom: `1px solid rgba(212, 175, 55, 0.1)`
            }}
          >
            <th className="px-4 py-3 text-left font-semibold" style={{ color: colors.gold[500] }}>
              Rank
            </th>
            <th className="px-4 py-3 text-left font-semibold" style={{ color: colors.gold[500] }}>
              Player
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: colors.gold[500] }}>
              Level
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: colors.gold[500] }}>
              Denarius
            </th>
            <th className="px-4 py-3 text-right font-semibold" style={{ color: colors.gold[500] }}>
              Prestige
            </th>
          </tr>
        </thead>
        <tbody>
          {players.map((player, idx) => (
            <tr
              key={player.id}
              style={{
                borderBottom: `1px solid rgba(212, 175, 55, 0.05)`,
                backgroundColor: idx % 2 === 0 ? 'transparent' : `rgba(212, 175, 55, 0.02)`
              }}
              className="hover:bg-opacity-50 transition-colors"
            >
              <td className="px-4 py-3 font-bold" style={{ color: colors.gold[500] }}>
                #{idx + 1}
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`/player/${player.id}`}
                  className="font-medium hover:underline"
                  style={{ color: colors.charcoal[800] }}
                >
                  {player.username}
                </Link>
              </td>
              <td className="px-4 py-3 text-right" style={{ color: colors.charcoal[600] }}>
                {player.rank || 1}
              </td>
              <td className="px-4 py-3 text-right font-mono" style={{ color: colors.burgundy[500] }}>
                {formatMoney(player.money)}
              </td>
              <td className="px-4 py-3 text-right" style={{ color: colors.charcoal[600] }}>
                {player.prestige || 0}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {players.length === 0 && (
        <div className="text-center py-8" style={{ color: colors.charcoal[500] }}>
          No players found
        </div>
      )}
    </div>
  );
}
