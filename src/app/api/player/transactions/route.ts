import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

export async function GET(request: Request) {
  const token = parseCookies(request.headers.get('Cookie') || '')[AUTH_COOKIE];
  if (!token) return Response.json({ error: 'Not authenticated' }, { status: 401 });
  const payload = await verifyJWT(token);
  if (!payload) return Response.json({ error: 'Invalid session' }, { status: 401 });

  const uuid = payload.mcUuid ?? payload.discordId;
  if (!uuid) return Response.json({ error: 'No player identity' }, { status: 403 });

  try {
    const res = await fetch(`${BACKEND_URL}/api/player/transactions?uuid=${uuid}&limit=20`, {
      headers: { ...(process.env.BOT_API_TOKEN ? { 'X-Bot-Token': process.env.BOT_API_TOKEN } : {}) },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return Response.json({ error: 'Failed to load' }, { status: res.status });
    return Response.json(await res.json(), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}
