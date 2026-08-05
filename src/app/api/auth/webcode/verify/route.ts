import { signJWT, AUTH_COOKIE, SESSION_TTL_SECONDS } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
const BOT_TOKEN = process.env.BOT_API_TOKEN || '';

/**
 * POST /api/auth/webcode/verify — exchange an in-game 6-digit login code
 * (from the plugin's `/webcode` command) for a real session on the live
 * domain. The actual Redis consume-and-validate happens on imperium-backend
 * (it holds the Redis connection); this route is a thin proxy that takes the
 * result and signs the edge-native session cookie the rest of the site
 * actually reads — the backend's own cookie is set on the wrong domain
 * (api.imperiummc.net) and never reaches the browser here.
 */
export async function POST(request: Request) {
  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let body: { code?: string };
  try {
    body = (await request.json()) as { code?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const code = (body.code ?? '').trim();
  if (!/^\d{6}$/.test(code)) {
    return Response.json({ error: 'Code must be 6 digits' }, { status: 400 });
  }

  // Forward the real client IP (Cloudflare sets CF-Connecting-IP correctly on
  // the incoming request we received) so the backend's rate limiter can key
  // on the actual end user instead of seeing every request as "the frontend".
  const realClientIp = request.headers.get('cf-connecting-ip');

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/auth/webcode/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}),
        ...(realClientIp ? { 'X-Original-Client-IP': realClientIp } : {}),
      },
      body: JSON.stringify({ code }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  if (!res.ok) {
    const data = await res.json().catch(() => null) as { error?: string } | null;
    return Response.json({ error: data?.error ?? `Backend returned ${res.status}` }, { status: res.status });
  }

  const data = (await res.json()) as { uuid: string; username: string | null; discordId: string | null };

  // signJWT throws if JWT_SECRET is unset. Surface a clear error instead of a 500.
  let jwt: string;
  try {
    jwt = await signJWT({
      authMethod: 'mc_code',
      mcUuid: data.uuid,
      ...(data.discordId ? { discordId: data.discordId } : {}),
    });
  } catch {
    console.error('[auth/webcode/verify] signJWT failed — JWT_SECRET is likely unset.');
    return Response.json({ error: 'Login is misconfigured on the server (JWT_SECRET unset)' }, { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true, uuid: data.uuid, username: data.username, discordId: data.discordId }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': `${AUTH_COOKIE}=${jwt}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`,
    },
  });
}
