import { requireAdmin, adminOk, adminError } from '@/app/api/admin/_guard';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/admin/player?query=<name|uuid>
 *
 * Looks up a player's profile (rank, balances, stats) for the admin panel.
 * Requires at least helper privileges (read-only lookup). Forwards to the
 * backend's WebPanelCommandHandler GET_PLAYER_PROFILE path.
 *
 * Until the backend implements the admin lookup, this returns a 501 with a
 * clear "not yet implemented" payload so the UI can show a friendly message.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin(request, 'helper');
  if (!guard.ok) return adminError(guard.status, guard.error);

  const url = new URL(request.url);
  const query = (url.searchParams.get('query') || '').trim();
  if (!query) {
    return adminError(400, 'A player name or UUID is required.');
  }

  const botToken = process.env.BOT_API_TOKEN || '';

  // Forward to the backend admin player-lookup endpoint.
  try {
    if (BACKEND_URL) {
      const res = await fetch(
        `${BACKEND_URL}/api/admin/player?query=${encodeURIComponent(query)}`,
        {
          headers: {
            'Content-Type': 'application/json',
            ...(botToken ? { 'X-Bot-Token': botToken } : {}),
            'X-Admin-Discord-Id': guard.session.payload.discordId,
          },
          signal: AbortSignal.timeout(9000),
        }
      );

      if (res.ok) {
        const data = await res.json();
        return adminOk(data);
      }

      // 404 from the backend = player genuinely not found.
      if (res.status === 404) {
        return adminError(404, 'No player matched that name or UUID.');
      }
      // 501 / 502 = backend hasn't wired this up yet.
      if (res.status === 501 || res.status === 502) {
        return Response.json(
          { notImplemented: true, error: 'Player lookup is not available on the backend yet.' },
          { status: 501, headers: { 'Cache-Control': 'no-store' } }
        );
      }
      const text = await res.text().catch(() => '');
      return adminError(res.status, text || `Backend returned ${res.status}`);
    }
  } catch {
    // fall through to not-implemented
  }

  return Response.json(
    { notImplemented: true, error: 'Player lookup is not available on the backend yet.' },
    { status: 501, headers: { 'Cache-Control': 'no-store' } }
  );
}
