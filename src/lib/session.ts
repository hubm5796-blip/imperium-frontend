import { verifyJWT, parseCookies, AUTH_COOKIE, type SessionPayload } from '@/lib/jwt';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
const BOT_TOKEN = process.env.BOT_API_TOKEN || '';

export type ResolvedSession =
  | { ok: true; uuid: string; discordUsername?: string }
  | { ok: false; status: 401; error: 'Not authenticated' | 'Invalid session' }
  | { ok: false; status: 403; error: 'Minecraft account not linked'; linkRequired: true };

/**
 * The single source of truth for "what Minecraft account is this request
 * for" across every player-data route. Minecraft is the only identity these
 * routes deal in — Discord is purely a sign-in shortcut, so a Discord
 * session resolves to its linked MC account (or fails closed) before ever
 * reaching a route handler; no route should read payload.discordId itself
 * to key a backend lookup.
 *
 * Consolidates what auth/me, storeAuth, and ~10 player/* routes used to each
 * reimplement slightly differently (some skipped the username-match
 * fallback, one degraded to passing discordId straight through as a lookup
 * key) into one resolution path.
 */
export async function resolveSession(request: Request): Promise<ResolvedSession> {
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

  const uuid = await resolveMcUuid(payload);
  if (!uuid) {
    return { ok: false, status: 403, error: 'Minecraft account not linked', linkRequired: true };
  }
  return { ok: true, uuid, discordUsername: payload.discordUsername };
}

/** Resolve a session payload straight to an MC UUID, or null if unresolvable. */
export async function resolveMcUuid(payload: SessionPayload): Promise<string | null> {
  if (payload.mcUuid) return payload.mcUuid;
  if (!payload.discordId || !BACKEND_URL) return null;

  // Method 1: discord_links table (the account was explicitly linked).
  try {
    const res = await fetch(
      `${BACKEND_URL}/api/player/profile?discord_id=${encodeURIComponent(payload.discordId)}`,
      { headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}, signal: AbortSignal.timeout(5000) },
    );
    if (res.ok) {
      const data = (await res.json()) as { uuid?: string };
      if (data.uuid) return data.uuid;
    }
  } catch {
    // Backend unreachable — fall through to method 2.
  }

  // Method 2: best-effort Discord-username-to-MC-username match.
  if (payload.discordUsername) {
    try {
      const res = await fetch(
        `${BACKEND_URL}/api/player/lookup?username=${encodeURIComponent(payload.discordUsername)}`,
        { headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}, signal: AbortSignal.timeout(3000) },
      );
      if (res.ok) {
        const data = (await res.json()) as { uuid?: string };
        if (data.uuid) return data.uuid;
      }
    } catch {
      // Best effort — no MC account resolvable.
    }
  }

  return null;
}

/** Standard headers for a server-to-server call into the backend on a resolved player's behalf. */
export function backendHeaders(): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...(BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}),
  };
}

export { BACKEND_URL };
