import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
const BOT_TOKEN = process.env.BOT_API_TOKEN || '';

/**
 * GET /api/auth/me — the current session, however it was established.
 * A 2xx response always means "logged in"; callers should branch on HTTP
 * status, not field presence (`discord` is legitimately null for an mc_code
 * session with no linked Discord account).
 *
 * Minecraft-link status used to be resolved by a *browser-side* fetch
 * straight to the backend's bot-gated profile endpoint — which had no way to
 * attach the bot token without shipping it to client JS, so it silently
 * 401'd on every call and every user showed as "not linked" forever. Moved
 * server-side here, where the bot token can actually be used safely.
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

  // mc_code sessions carry the UUID directly in the token (no lookup needed).
  // Discord sessions: try discord_links lookup first, then username match.
  let mcUuid: string | null = payload.mcUuid ?? null;
  let mcUsername: string | null = null;
  if (!mcUuid && payload.discordId && BACKEND_URL) {
    // Method 1: Check discord_links table
    try {
      const res = await fetch(
        `${BACKEND_URL}/api/player/profile?discord_id=${encodeURIComponent(payload.discordId)}`,
        { headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}, signal: AbortSignal.timeout(3000) }
      );
      if (res.ok) {
        const data = (await res.json()) as { uuid?: string; username?: string };
        mcUuid = data.uuid ?? null;
        mcUsername = data.username ?? null;
      }
    } catch { /* backend unreachable */ }

    // Method 2: If no link, try matching Discord username to MC username
    if (!mcUuid && payload.discordUsername && BACKEND_URL) {
      try {
        const res = await fetch(
          `${BACKEND_URL}/api/player/lookup?username=${encodeURIComponent(payload.discordUsername)}`,
          { headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {}, signal: AbortSignal.timeout(3000) }
        );
        if (res.ok) {
          const data = (await res.json()) as { uuid?: string; username?: string };
          mcUuid = data.uuid ?? null;
          mcUsername = data.username ?? null;
        }
      } catch { /* best effort */ }
    }
  }

  // For mc_code sessions (UUID known from the token), still try to resolve the
  // username from the backend so the dashboard shows a name, not just a UUID.
  if (mcUuid && !mcUsername && BACKEND_URL) {
    try {
      const res = await fetch(
        `${BACKEND_URL}/api/player/profile?uuid=${encodeURIComponent(mcUuid)}`,
        {
          headers: BOT_TOKEN ? { 'X-Bot-Token': BOT_TOKEN } : {},
          signal: AbortSignal.timeout(5000),
        },
      );
      if (res.ok) {
        const data = (await res.json()) as { username?: string };
        mcUsername = data.username ?? null;
      }
    } catch {
      // Best-effort — the UUID still shows if the username can't be resolved.
    }
  }

  return Response.json({
    authMethod: payload.authMethod,
    discord: payload.discordId
      ? {
          id: payload.discordId,
          username: payload.discordUsername ?? null,
          avatar: payload.discordAvatar ?? null,
        }
      : null,
    mcLinked: mcUuid !== null,
    mcUuid,
    mcUsername,
  });
}
