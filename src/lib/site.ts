/**
 * Site-wide constants. Centralizes links that were previously duplicated as
 * hardcoded strings across many components (the Discord invite appeared 10×).
 * Import from '@/lib/site' so there's one place to change them.
 */
export const DISCORD_URL = 'https://discord.gg/9qdP3Uqx3q';

/** Primary nav items (data-driven so the navbar isn't a hardcoded island). */
export const NAV_ITEMS: { href: string; label: string }[] = [
  { href: '/features', label: 'Features' },
  { href: '/progression', label: 'Progression' },
  { href: '/economy', label: 'Economy' },
  { href: '/leaderboards', label: 'Leaderboards' },
];
