// Shared server-side guard for /api/admin/* routes.
//
// SECURITY (per the admin-panel spec): never trust client-side permission
// checks alone. Every admin API route MUST verify the JWT AND confirm the
// caller actually has the required backend-confirmed privilege before doing
// anything.
//
// Each route calls requireAdmin(request, role) and short-circuits on a 401/403
// when the caller isn't allowed. The returned payload is the caller's session.

import { verifyJWT, parseCookies, AUTH_COOKIE, type SessionPayload } from '@/lib/jwt';
import { deriveFlags, type AdminPermissions } from '@/lib/admin';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || '';

/** Minimum role required to perform an admin action. */
export type AdminRole = 'helper' | 'mod' | 'admin';

const ROLE_RANK: Record<AdminRole, number> = { helper: 1, mod: 2, admin: 3 };

function grantsHeld(p: AdminPermissions): { helper: boolean; mod: boolean; admin: boolean } {
  return { helper: p.isHelper, mod: p.isMod, admin: p.isAdmin };
}

/** True if `held` satisfies the required role (admin > mod > helper). */
export function hasRole(held: AdminPermissions, required: AdminRole): boolean {
  const g = grantsHeld(held);
  const levels: AdminRole[] = ['helper', 'mod', 'admin'];
  for (const lvl of levels) {
    if (g[lvl]) return ROLE_RANK[lvl] >= ROLE_RANK[required];
  }
  return false;
}

export interface GuardedSession {
  payload: SessionPayload & { iat: number; exp: number };
  perms: AdminPermissions;
}

/** Possible guard outcomes — callers switch on `ok`. */
export type GuardResult =
  | { ok: true; session: GuardedSession }
  | { ok: false; status: number; error: string };

/**
 * Resolve the caller's session and backend-confirmed permissions, then enforce
 * the required role. Returns a discriminated union so route handlers can
 * produce the right HTTP response without juggling exceptions.
 *
 * Returns `ok:false` with status 401 when unauthenticated, and 403 when
 * authenticated but lacking the role — and crucially, 200 ok:false on a
 * *backend error* is treated as "no access" (fail closed).
 */
export async function requireAdmin(
  request: Request,
  required: AdminRole
): Promise<GuardResult> {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = parseCookies(cookieHeader);
  const token = cookies[AUTH_COOKIE];

  if (!token) {
    return { ok: false, status: 401, error: 'Not authenticated' };
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return { ok: false, status: 401, error: 'Invalid session' };
  }

  const perms = await resolvePermissions(payload.discordId);

  if (!hasRole(perms, required)) {
    return { ok: false, status: 403, error: 'Insufficient permissions' };
  }

  return { ok: true, session: { payload, perms } };
}

/** Ask the backend for the caller's LuckPerms groups; fail closed on error. */
async function resolvePermissions(discordId: string): Promise<AdminPermissions> {
  const botToken = process.env.BOT_API_TOKEN || '';
  try {
    if (!BACKEND_URL) return deriveFlags([]);
    const res = await fetch(
      `${BACKEND_URL}/api/player/permissions?discord_id=${discordId}`,
      {
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
        },
        signal: AbortSignal.timeout(8000),
      }
    );
    if (!res.ok) return deriveFlags([]);
    const data = await res.json();
    const groups: string[] = Array.isArray(data.groups) ? data.groups : [];
    if (typeof data.isAdmin === 'boolean') {
      return {
        isAdmin: Boolean(data.isAdmin),
        isMod: Boolean(data.isMod),
        isHelper: Boolean(data.isHelper),
        groups,
      };
    }
    return deriveFlags(groups);
  } catch {
    return deriveFlags([]);
  }
}

/** Standard JSON helper used by all admin routes. */
export function adminError(status: number, message: string): Response {
  return Response.json({ error: message }, { status, headers: { 'Cache-Control': 'no-store' } });
}

/** Standard JSON helper for successful responses. */
export function adminOk(data: unknown): Response {
  return Response.json(data, { headers: { 'Cache-Control': 'no-store' } });
}
