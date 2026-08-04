import { requireAdmin, adminOk, adminError } from '@/app/api/admin/_guard';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/admin/status — detailed server status for the admin panel.
 *
 * Like the public /api/server/status but enriched with TPS, memory, and the
 * online-player list, which only staff should see. Requires helper (read-only)
 * privileges. Falls back to a best-effort public status object when the
 * detailed backend endpoint isn't available.
 */
export async function GET(request: Request) {
  const guard = await requireAdmin(request, 'helper');
  if (!guard.ok) return adminError(guard.status, guard.error);

  const botToken = process.env.BOT_API_TOKEN || '';

  // Prefer the detailed admin status endpoint, then fall back to the public one.
  const endpoints = [`${BACKEND_URL}/api/admin/server/status`, `${BACKEND_URL}/api/server/status`];
  for (const endpoint of endpoints) {
    try {
      if (!BACKEND_URL) break;
      const res = await fetch(endpoint, {
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
          'X-Admin-Discord-Id': guard.session.payload.discordId,
        },
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) {
        const data = await res.json();
        return adminOk({ ...data, source: 'backend', timestamp: Date.now() });
      }
    } catch {
      // try the next endpoint
    }
  }

  // Best-effort fallback: online + counts only, no TPS/memory/player list.
  return adminOk({
    online: false,
    playerCount: 0,
    maxPlayers: 200,
    tps: null,
    memoryUsedMb: null,
    memoryMaxMb: null,
    players: [],
    timestamp: Date.now(),
    source: 'fallback',
  });
}
