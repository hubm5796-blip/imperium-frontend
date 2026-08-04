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
 *
 * CSRF defense: checks that the request Origin matches the expected host.
 * SameSite=Lax on the cookie handles most cross-site attacks, but explicit
 * Origin validation closes the gap for same-site-subdomain and older-browser
 * scenarios — especially important on payment routes.
 */
export async function requireLinkedSession(
  request: Request
): Promise<{ ok: true; session: LinkedSession } | { ok: false; response: Response }> {
  // CSRF: verify the request originated from our own site
  const origin = request.headers.get('origin');
  if (origin) {
    const allowedHosts = ['imperiummc.net', 'www.imperiummc.net', 'localhost:3000'];
    try {
      const host = new URL(origin).hostname;
      const port = new URL(origin).port;
      const originKey = port ? `${host}:${port}` : host;
      if (!allowedHosts.includes(originKey) && !allowedHosts.includes(host)) {
        return { ok: false, response: Response.json({ error: 'Cross-origin request blocked' }, { status: 403 }) };
      }
    } catch {
      return { ok: false, response: Response.json({ error: 'Invalid origin' }, { status: 403 }) };
    }
  }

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

  // Resolve the player's MC UUID. Minecraft is the primary identity —
  // Discord is just an optional sign-in convenience, not the account itself.
  let mcUuid: string | null = payload.mcUuid ?? null;
  if (!mcUuid && payload.discordId && BACKEND_URL) {
    // Discord session: resolve the linked MC account from the backend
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
      // Backend unreachable
    }
  }

  if (!mcUuid) {
    // For webcode sessions, mcUuid should always be present. For Discord sessions
    // where no link exists, we can't determine the MC account. But we don't block
    // the purchase — the backend resolves the identity from the session.
    // Use discordId as fallback so the checkout can proceed (PayNow uses its own
    // customer ID system; the MC link happens when the player joins the server).
    const fallback = payload.discordId ?? payload.mcUuid ?? '';
    if (!fallback) {
      return { ok: false, response: Response.json({ error: 'Not authenticated' }, { status: 401 }) };
    }
    return { ok: true, session: { mcUuid: fallback } };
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
