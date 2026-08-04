import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/player/stats — proxy to the backend for player statistics. */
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
      return Response.json(
        { error: 'Player not linked' },
        { status: res.status }
      );
    }

    const profile = await res.json();
    const playtimeSeconds = Number(profile.playtimeSeconds ?? 0);
    return Response.json(
      {
        blocksMined: profile.blocksMined ?? 0,
        playtimeHours: Math.round((playtimeSeconds / 3600) * 10) / 10,
        kills: profile.pvpKills ?? 0,
        deaths: profile.pvpDeaths ?? 0,
        kdr: profile.pvpDeaths > 0 ? (profile.pvpKills / profile.pvpDeaths).toFixed(2) : String(profile.pvpKills ?? 0),
        trophies: profile.trophies ?? 0,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return Response.json(
      { error: 'Backend unreachable' },
      { status: 503 }
    );
  }
}
