import { ReactNode } from 'react';

/**
 * StatTile — square card: muted Lucide icon, big mono number, caption label
 * below (design system §6). Used for blocks, kills, playtime. Consistent across
 * dashboard + bot /stats.
 */
export function StatTile({
  icon,
  value,
  label,
}: {
  icon?: ReactNode;
  value: ReactNode;
  label: string;
}) {
  return (
    <div className="card stat-tile">
      {icon ? (
        <span className="stat-tile-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <span className="stat-tile-value">{value}</span>
      <span className="stat-tile-label">{label}</span>
    </div>
  );
}
