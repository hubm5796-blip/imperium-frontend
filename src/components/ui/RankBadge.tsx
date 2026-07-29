/**
 * RankBadge — the signature shield/laurel frame with a Roman numeral center
 * (design system §6/§7). Same component everywhere a player's rank shows:
 * dashboard hero, leaderboards, profile.
 *
 * Rank NAMES are deferred this sprint (kept as Rank I–X), so this renders the
 * numeral + tier color only. When names are ratified, add an optional `name`
 * prop — no rework needed.
 */
export function RankBadge({
  roman,
  color,
  size = 48,
  className,
}: {
  roman: string;
  color: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={['rank-badge', className].filter(Boolean).join(' ')}
      style={
        {
          width: size,
          height: size,
          ['--rank-color' as string]: color,
        } as React.CSSProperties
      }
      aria-label={`Rank ${roman}`}
    >
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
        {/* Shield frame */}
        <path
          d="M24 3l16 5v12c0 10.5-6.8 19.8-16 23-9.2-3.2-16-12.5-16-23V8l16-5z"
          fill="none"
          stroke="var(--rank-color)"
          strokeWidth="1.8"
        />
        {/* Inner laurel hints (two small arcs) */}
        <path
          d="M12 17c-1.5 3-1.5 6 0 9M36 17c1.5 3 1.5 6 0 9"
          fill="none"
          stroke="var(--rank-color)"
          strokeWidth="1.1"
          opacity="0.55"
        />
      </svg>
      <span className="rank-badge-numeral">{roman}</span>
    </span>
  );
}
