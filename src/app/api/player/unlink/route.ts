import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL =
  process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** POST /api/player/unlink — removes the Discord↔Minecraft link on the backend.
 *
 * Verifies the session JWT, extracts the Discord ID, and forwards a DELETE to
 * the backend's link endpoint with the bot token (backend requires bot auth for
 * discord_id mutations). Mirrors the auth pattern used by the other /api/player
 * routes (profile, balances, stats).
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

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  const botToken = process.env.BOT_API_TOKEN || '';

  try {
    const res = await fetch(`${BACKEND_URL}/api/link`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        ...(botToken ? { 'X-Bot-Token': botToken } : {}),
      },
      body: JSON.stringify({ discord_id: payload.discordId }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return Response.json({ error: 'Unlink failed' }, { status: res.status });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}
