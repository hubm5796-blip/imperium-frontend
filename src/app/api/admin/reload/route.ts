import { requireAdmin, adminOk, adminError } from '@/app/api/admin/_guard';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** POST /api/admin/reload — reload plugin/server config.
 *
 * Maps to the plugin's WebPanelCommandHandler SET_CONFIG / reload path.
 * Admin-only (this is a disruptive operation). Returns 501 (not implemented)
 * when the backend isn't ready.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin(request, 'admin');
  if (!guard.ok) return adminError(guard.status, guard.error);

  const botToken = process.env.BOT_API_TOKEN || '';
  try {
    if (BACKEND_URL) {
      const res = await fetch(`${BACKEND_URL}/api/admin/reload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
          'X-Admin-Discord-Id': guard.session.payload.discordId,
        },
        body: JSON.stringify({ actor: guard.session.payload.discordUsername }),
        signal: AbortSignal.timeout(12000),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return adminOk({ ok: true, ...data });
      }
      if (res.status === 501 || res.status === 502) {
        return Response.json(
          { notImplemented: true, ok: false, error: 'Config reload is not available on the backend yet.' },
          { status: 501, headers: { 'Cache-Control': 'no-store' } }
        );
      }
      const text = await res.text().catch(() => '');
      return adminError(res.status, text || `Backend returned ${res.status}`);
    }
  } catch {
    // fall through
  }

  return Response.json(
    { notImplemented: true, ok: false, error: 'Config reload is not available on the backend yet.' },
    { status: 501, headers: { 'Cache-Control': 'no-store' } }
  );
}
