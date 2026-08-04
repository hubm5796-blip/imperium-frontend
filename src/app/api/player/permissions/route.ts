import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';
import { deriveFlags, NO_ACCESS, type AdminPermissions } from '@/lib/admin';

export const runtime = 'nodejs';

/** GET /api/player/permissions — LuckPerms-derived admin flags for the logged-in user.
 *
 * Verifies the session, then asks the backend for the player's LuckPerms
 * groups by their linked MC account. LuckPerms is UUID-keyed regardless of
 * how the player logged in.
 *
 * Until the backend implements `/api/player/permissions`, this route returns
 * the safe NO_ACCESS default so the public dashboard keeps working and the
 * admin panel stays hidden.
 */
export async function GET(request: Request) {
  const session = await resolveSession(request);
  if (!session.ok) {
    return Response.json(NO_ACCESS, { status: session.status === 403 ? 200 : session.status });
  }

  try {
    if (BACKEND_URL) {
      const res = await fetch(
        `${BACKEND_URL}/api/player/permissions?uuid=${encodeURIComponent(session.uuid)}`,
        { headers: backendHeaders(), signal: AbortSignal.timeout(8000) },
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
