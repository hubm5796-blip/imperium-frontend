import { signJWT, AUTH_COOKIE, SESSION_TTL_SECONDS } from '@/lib/jwt';
import { resolveMcUuid, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const BOT_TOKEN = process.env.BOT_API_TOKEN || '';

/**
 * GET /api/auth/callback?session=<CODE> — the backend completed Discord OAuth
 * (it owns DISCORD_CLIENT_SECRET) and redirected here with a one-time session
 * code. Exchange that code for the resolved Discord identity via the backend's
 * POST /api/auth/exchange, then sign this frontend's own session cookie on
 * imperiummc.net. The backend never sets a browser cookie that matters here —
 * the live session lives on this domain, signed with this frontend's JWT_SECRET.
 *
 * Mirrors the webcode/verify pattern: backend does the privileged work, frontend
 * signs the cookie that actually reaches the browser.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const sessionCode = url.searchParams.get('session');
  const loginUrl = new URL('/login', request.url);

  if (!sessionCode) {
    loginUrl.searchParams.set('error', 'missing_session');
    return Response.redirect(loginUrl, 302);
  }

  const realClientIp = request.headers.get('cf-connecting-ip');

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/auth/exchange`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}),
        ...(realClientIp ? { 'X-Original-Client-IP': realClientIp } : {}),
      },
      body: JSON.stringify({ code: sessionCode }),
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    loginUrl.searchParams.set('error', 'backend_unreachable');
    return Response.redirect(loginUrl, 302);
  }

  if (!res.ok) {
    // 404 = code missing/expired/consumed (60s window elapsed or replay).
    loginUrl.searchParams.set('error', 'exchange_failed');
    return Response.redirect(loginUrl, 302);
  }

  const data = (await res.json()) as {
    discordId: string;
    discordUsername: string | null;
    discordAvatar: string | null;
  };

  // Discord login is only a sign-in shortcut for an already-linked Minecraft
  // account — resolve it now (not lazily on every later request) and reject
  // outright if unresolvable, rather than issuing a session that then hits
  // "link required" on every single thing it tries to do.
  const mcUuid = await resolveMcUuid({
    authMethod: 'discord',
    discordId: data.discordId,
    discordUsername: data.discordUsername ?? undefined,
  });
  if (!mcUuid) {
    loginUrl.searchParams.set('error', 'discord_not_linked');
    return Response.redirect(loginUrl, 302);
  }

  // signJWT throws if JWT_SECRET is unset (the frontend's own session-signing secret). Catch it
  // so the user sees a clear 'server_config' error on /login instead of a raw 500 — the OAuth
  // itself succeeded, the failure is purely a missing frontend env var only staff can set.
  let jwt: string;
  try {
    jwt = await signJWT({
      authMethod: 'discord',
      discordId: data.discordId,
      discordUsername: data.discordUsername ?? undefined,
      discordAvatar: data.discordAvatar,
      mcUuid,
    });
  } catch {
    console.error('[auth/callback] signJWT failed — JWT_SECRET is likely unset on the frontend.');
    loginUrl.searchParams.set('error', 'server_config');
    return Response.redirect(loginUrl, 302);
  }

  return new Response(null, {
    status: 302,
    headers: {
      'Set-Cookie': `${AUTH_COOKIE}=${jwt}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`,
      Location: new URL('/dashboard', request.url).toString(),
    },
  });
}
