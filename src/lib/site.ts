/**
 * Site-wide constants. Centralizes links that were previously duplicated as
 * hardcoded strings across many components (the Discord invite appeared 10x).
 * Import from '@/lib/site' so there's one place to change them.
 */
export const DISCORD_URL = 'https://discord.gg/9qdP3Uqx3q';
export const TWITTER_URL = 'https://x.com/PlayImperiumMC';
export const YOUTUBE_URL = 'https://www.youtube.com/@PlayImperiumMC';
export const TIKTOK_URL = 'https://www.tiktok.com/@playimperium_mc';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61591393622123';
export const TWITCH_URL = 'https://www.twitch.tv/playimperiummc';
export const INSTAGRAM_URL = 'https://www.instagram.com/playimperium_mc/';
export const REDDIT_URL = 'https://www.reddit.com/r/ImperiumMC/';

/** Minecraft server IP shown in the navbar pill / footer. */
export const SERVER_IP = 'play.imperiummc.net';

/** Markdown-friendly brand wordmark. */
export const BRAND_WORDMARK = 'IMPERIUM MC';
export const BRAND_TAGLINE = 'Roma Aeterna';

/**
 * Nav items — split into primary (always visible) and secondary (grouped under
 * a "More" dropdown in the desktop navbar). Data-driven so the navbar and
 * footer stay in sync instead of being two hardcoded islands.
 */

/** Primary nav — the most important links shown directly in the top bar. */
export const NAV_PRIMARY: { href: string; label: string }[] = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/store', label: 'Store' },
  { href: '/progression', label: 'Progression' },
  { href: '/leaderboards', label: 'Leaderboards' },
];

/** Secondary nav — grouped under the "More" dropdown to declutter the bar. */
export const NAV_SECONDARY: { href: string; label: string }[] = [
  { href: '/wiki', label: 'Wiki' },
  { href: '/economy', label: 'Economy' },
  { href: '/community', label: 'Community' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/support', label: 'Support' },
];

/** Full set — kept for backward compat (Footer "Quick Links", mobile drawer). */
export const NAV_ITEMS: { href: string; label: string }[] = [
  ...NAV_PRIMARY,
  ...NAV_SECONDARY,
];
