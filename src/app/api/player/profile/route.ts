import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/player/profile — proxy to the backend using the authenticated session.
 *
 * The frontend uses its own edge-compatible JWT for auth. This route verifies
 * that JWT, extracts the Discord ID, and forwards the request to the backend's
 * profile endpoint with the bot token (since the backend requires bot auth for
 * discord_id queries). In production, both services share the same secret.
 */
export async function GET(request: Request) {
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
    // Use mcUuid for webcode sessions, discordId for Discord sessions
    const uuid = payload.mcUuid ?? '';
    const discordId = payload.discordId ?? '';
    const queryParam = uuid ? `uuid=${encodeURIComponent(uuid)}` : `discord_id=${encodeURIComponent(discordId)}`;
    const res = await fetch(
      `${BACKEND_URL}/api/player/profile?${queryParam}`,
      {
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return Response.json(
        { error: text || `Backend returned ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return Response.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return Response.json(
      { error: 'Backend unreachable' },
      { status: 503 }
    );
  }
}
