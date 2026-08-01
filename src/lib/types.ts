// Shared TypeScript types for the ImperiumMC backend contract.
// Backend API: https://api.imperiummc.net (or http://localhost:3001 in dev)

export interface DiscordProfile {
  id: string;
  username: string;
  /** avatar hash from Discord; render via cdn.discordapp.com */
  avatar: string | null;
}

export interface MinecraftLink {
  uuid: string;
  username?: string;
  linked: boolean;
}

/** Shape returned by GET /api/auth/me */
export interface AuthMeResponse {
  discord: DiscordProfile;
  minecraft: MinecraftLink | null;
}

/** A normalized, fully-linked user object built from AuthMeResponse. */
export interface User {
  discord: DiscordProfile;
  minecraft: MinecraftLink | null;
}

/** GET /api/player/profile */
export interface PlayerProfile {
  username: string;
  uuid: string;
  /** rank number 1..10 at launch */
  rank: number;
  /** Roman numeral representation of rank, e.g. "I", "X" */
  rankRoman: string;
  /** prestige era 0..8 */
  prestige: number;
  /** faction / story path name */
  faction?: string | null;
  joinedAt?: string | null;
}

/** GET /api/player/balances - the four Imperium currencies */
export interface PlayerBalances {
  /** 🪙 Aureus - premium prestige currency */
  aureus: number;
  /** 💰 Denarius - standard currency */
  denarius: number;
  /** ⛁ Auctoritas - influence/authority currency */
  auctoritas: number;
  /** ⎈ Civitas - civic contribution currency */
  civitas: number;
}

/** GET /api/player/stats */
export interface PlayerStats {
  blocksMined: number;
  /** playtime in hours */
  playtimeHours: number;
  kills: number;
  deaths: number;
  /** kill/death ratio, derived client-side when both present */
  kdr?: number;
  /** total achievement/pvp trophies, returned by the stats route */
  trophies?: number;
}

/** Standard backend error envelope */
export interface ApiError {
  error: string;
  message?: string;
}
