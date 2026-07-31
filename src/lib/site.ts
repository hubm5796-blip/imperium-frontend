/**
 * Site-wide constants. Centralizes links that were previously duplicated as
 * hardcoded strings across many components (the Discord invite appeared 10x).
 * Import from '@/lib/site' so there's one place to change them.
 */
export const DISCORD_URL = 'https://discord.gg/9qdP3Uqx3q';
export const TWITTER_URL = 'https://x.com/PlayImperiumMC';
export const YOUTUBE_URL = 'https://www.youtube.com/@PlayImperiumMC';
export const TIKTOK_URL = 'https://www.tiktok.com/@playimperium_mc';

/** Minecraft server IP shown in the navbar pill / footer. */
export const SERVER_IP = 'play.imperiummc.net';

/** Markdown-friendly brand wordmark. */
export const BRAND_WORDMARK = 'IMPERIUM MC';
export const BRAND_TAGLINE = 'Roma Aeterna';

/**
 * Primary nav items — every public top-level page. Data-driven so the navbar
 * and footer stay in sync instead of being two hardcoded islands.
 */
export const NAV_ITEMS: { href: string; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/store', label: 'Store' },
  { href: '/progression', label: 'Progression' },
  { href: '/leaderboards', label: 'Leaderboards' },
  { href: '/economy', label: 'Economy' },
  { href: '/community', label: 'Community' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/support', label: 'Support' },
];
