import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
const BOT_TOKEN = process.env.BOT_API_TOKEN || '';

export interface LinkedSession {
  mcUuid: string;
}

/**
 * Resolve the caller's session for /api/store/* routes and enforce that a
 * Minecraft account is linked — a Discord-only session must not be able to
 * do anything store-related (checkout, view/change subscription) until it's
 * linked, matching the same rule the dashboard already nudges for.
 * Returns a Response to send as-is on failure, or the resolved session.
 */
export async function requireLinkedSession(
  request: Request
): Promise<{ ok: true; session: LinkedSession } | { ok: false; response: Response }> {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = parseCookies(cookieHeader);
  const token = cookies[AUTH_COOKIE];

  if (!token) {
    return { ok: false, response: Response.json({ error: 'Not authenticated' }, { status: 401 }) };
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return { ok: false, response: Response.json({ error: 'Invalid session' }, { status: 401 }) };
  }

  let mcUuid: string | null = payload.mcUuid ?? null;
  if (!mcUuid && payload.discordId && BACKEND_URL) {
    try {
      const res = await fetch(
        `${BACKEND_URL}/api/player/profile?discord_id=${encodeURIComponent(payload.discordId)}`,
        {
          headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {},
          signal: AbortSignal.timeout(5000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { uuid?: string };
        mcUuid = data.uuid ?? null;
      }
    } catch {
      // Backend unreachable — fail closed below (mcUuid stays null).
    }
  }

  if (!mcUuid) {
    return {
      ok: false,
      response: Response.json(
        { error: 'Minecraft account not linked', linkRequired: true },
        { status: 403 }
      ),
    };
  }

  return { ok: true, session: { mcUuid } };
}

/** Standard headers for a server-to-server call into the backend's /store/* routes. */
export function storeBackendHeaders(mcUuid: string): HeadersInit {
  return {
    'Content-Type': 'application/json',
    ...(BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}),
    'X-Mc-Uuid': mcUuid,
  };
}

export { BACKEND_URL };
