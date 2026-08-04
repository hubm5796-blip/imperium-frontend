import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL =
  process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** POST /api/player/preferences — saves dashboard preferences.
 *
 * Verifies the session JWT and forwards the preference payload to the backend
 * when it is reachable. If the backend does not support preferences yet (or is
 * not configured), the route still returns success so the optimistic client UI
 * is not disturbed — preferences are intentionally non-blocking.
 *
 * Accepted body shape (all optional): {
 *   notifications?: Record<string, boolean>,
 *   accessibility?: Record<string, boolean>,
 *   language?: string,
 * }
 */
export async function POST(request: Request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = parseCookies(cookieHeader);
  const token = cookies[AUTH_COOKIE];

  if (!token) {
    return Response.json({ error: 'Not authenticated' }, { status: 401 });
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return Response.json({ error: 'Invalid session' }, { status: 401 });
  }

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    // No/invalid JSON body — nothing to save, but the session is valid.
    body = null;
  }

  // No backend configured, or backend doesn't support preferences yet.
  // Accept the request so the client keeps its optimistic state.
  if (!BACKEND_URL) {
    return Response.json({ success: true, persisted: false });
  }

  const botToken = process.env.BOT_API_TOKEN || '';

  try {
    const res = await fetch(`${BACKEND_URL}/api/player/preferences`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(botToken ? { 'X-Bot-Token': botToken } : {}),
      },
      body: JSON.stringify({ discord_id: payload.discordId, preferences: body }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      // Backend rejected the payload or endpoint is missing — fall back to a
      // soft success so the client UI is unaffected. Preferences are best-effort.
      return Response.json({ success: true, persisted: false });
    }

    return Response.json({ success: true, persisted: true });
  } catch {
    // Backend unreachable — soft success (non-blocking).
    return Response.json({ success: true, persisted: false });
  }
}
