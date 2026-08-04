// Admin permission helpers for the ImperiumMC dashboard.
//
// The plugin exposes a Redis-based WebPanelCommandHandler that processes
// admin commands (PUNISH_PLAYER, GET_PLAYER_PROFILE, GIVE_RANK, SET_CONFIG…).
// Players are granted privileges through in-game LuckPerms groups. These
// helpers mirror that on the website: checkAdminPermissions() queries the
// backend (which in turn asks the plugin for the player's LuckPerms groups)
// and returns a normalized AdminPermissions object.
//
// Until the backend wires up the LuckPerms lookup, every call gracefully
// resolves to a "no access" result rather than throwing, so the public
// dashboard keeps working.

import { apiFetch } from '@/lib/api';

export interface AdminPermissions {
  /** Top-level owner/admin — full power, including server config. */
  isAdmin: boolean;
  /** Moderator — player management (warn/mute/kick/ban). */
  isMod: boolean;
  /** Helper — read-only player lookup + limited moderation. */
  isHelper: boolean;
  /** Raw LuckPerms group names the player belongs to. */
  groups: string[];
}

/** A safe "no access" result, returned whenever the backend can't answer. */
export const NO_ACCESS: AdminPermissions = {
  isAdmin: false,
  isMod: false,
  isHelper: false,
  groups: [],
};

// LuckPerms group names created by RankGroupBootstrapService.kt.
// Group names use underscores (sr_mod, head_admin, jr_mod).
const ADMIN_GROUPS = new Set(['admin', 'sr_admin', 'head_admin', 'developer', 'manager', 'owner']);
const MOD_GROUPS = new Set(['mod', 'sr_mod', 'jr_mod', 'admin', 'sr_admin', 'head_admin', 'developer', 'manager', 'owner']);
const HELPER_GROUPS = new Set(['trainee', 'tester', 'builder', 'mod', 'sr_mod', 'jr_mod', 'admin', 'sr_admin', 'head_admin', 'developer', 'manager', 'owner']);

/** Derive boolean flags from a raw list of LuckPerms groups. */
export function deriveFlags(groups: string[]): AdminPermissions {
  const lower = groups.map((g) => g.toLowerCase());
  return {
    isAdmin: lower.some((g) => ADMIN_GROUPS.has(g)),
    isMod: lower.some((g) => MOD_GROUPS.has(g)),
    isHelper: lower.some((g) => HELPER_GROUPS.has(g)),
    groups,
  };
}

/**
 * Checks if the current (logged-in) user has admin/mod/helper privileges.
 *
 * In production this queries the backend for the player's LuckPerms groups.
 * Falls back to NO_ACCESS if the backend doesn't support it yet, so the UI
 * never breaks while the integration is being built.
 */
export async function checkAdminPermissions(): Promise<AdminPermissions> {
  try {
    const data = await apiFetch<{ groups: string[]; isAdmin: boolean; isMod: boolean; isHelper: boolean }>(
      '/api/player/permissions'
    );
    // Prefer the backend-computed flags, but recompute defensively in case
    // the backend only returned `groups`.
    if (typeof data.isAdmin === 'boolean') {
      return {
        isAdmin: data.isAdmin,
        isMod: data.isMod,
        isHelper: data.isHelper,
        groups: data.groups ?? [],
      };
    }
    return deriveFlags(data.groups ?? []);
  } catch {
    return { ...NO_ACCESS };
  }
}

/** Convenience: can the user perform player moderation actions (warn/mute/kick/ban)? */
export function canModerate(p: AdminPermissions): boolean {
  return p.isMod || p.isAdmin;
}

/** Convenience: can the user view the admin panel at all? */
export function canAccessAdmin(p: AdminPermissions): boolean {
  return p.isAdmin || p.isMod || p.isHelper;
}
