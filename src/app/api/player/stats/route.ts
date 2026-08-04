import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';

/** GET /api/player/stats — proxy to the backend, keyed on the caller's linked MC account. */
export async function GET(request: Request) {
  const session = await resolveSession(request);
  if (!session.ok) {
    return Response.json(
      { error: session.error, ...('linkRequired' in session ? { linkRequired: true } : {}) },
      { status: session.status },
    );
  }

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  try {
    const res = await fetch(
      `${BACKEND_URL}/api/player/profile?uuid=${encodeURIComponent(session.uuid)}`,
      { headers: backendHeaders(), signal: AbortSignal.timeout(8000) },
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
