import { verifyJWT, parseCookies, AUTH_COOKIE } from '@/lib/jwt';
import { deriveFlags, NO_ACCESS, type AdminPermissions } from '@/lib/admin';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/player/permissions — LuckPerms-derived admin flags for the logged-in user.
 *
 * Verifies the session JWT, then asks the backend for the player's LuckPerms
 * groups. The backend (which talks to the plugin over Redis) is the source of
 * truth for who is an admin/mod/helper.
 *
 * Until the backend implements `/api/player/permissions`, this route returns
 * the safe NO_ACCESS default so the public dashboard keeps working and the
 * admin panel stays hidden.
 */
export async function GET(request: Request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies = parseCookies(cookieHeader);
  const token = cookies[AUTH_COOKIE];

  if (!token) {
    // Not logged in — definitely no admin access.
    return Response.json(NO_ACCESS, { status: 401 });
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return Response.json(NO_ACCESS, { status: 401 });
  }

  const botToken = process.env.BOT_API_TOKEN || '';

  // Ask the backend for this Discord user's LuckPerms groups. The backend
  // resolves Discord id -> Minecraft uuid -> LuckPerms groups.
  try {
    if (BACKEND_URL) {
      const res = await fetch(
        `${BACKEND_URL}/api/player/permissions?discord_id=${payload.discordId}`,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(botToken ? { 'X-Bot-Token': botToken } : {}),
          },
          signal: AbortSignal.timeout(8000),
        }
      );

      if (res.ok) {
        const data = await res.json();
        // Backend may return either pre-computed flags or just `groups`.
        const groups: string[] = Array.isArray(data.groups) ? data.groups : [];
        const result: AdminPermissions =
          typeof data.isAdmin === 'boolean'
            ? {
                isAdmin: Boolean(data.isAdmin),
                isMod: Boolean(data.isMod),
                isHelper: Boolean(data.isHelper),
                groups,
              }
            : deriveFlags(groups);
        return Response.json(result, {
          headers: { 'Cache-Control': 'no-store' },
        });
      }

      // 404 / "not yet implemented" from the backend → safe default.
      if (res.status === 404 || res.status === 501) {
        return Response.json(NO_ACCESS, {
          headers: { 'Cache-Control': 'no-store' },
        });
      }
    }
  } catch {
    // Backend unreachable — fall through to the safe default.
  }

  // Backend not configured or didn't respond → no admin access for now.
  return Response.json(NO_ACCESS, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
