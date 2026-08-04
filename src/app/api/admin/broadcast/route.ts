import { requireAdmin, adminOk, adminError } from '@/app/api/admin/_guard';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** POST /api/admin/broadcast — send a server-wide message.
 *
 * Body: { message: string }
 * Maps to the plugin's WebPanelCommandHandler broadcast path. Admin-only.
 * Returns 501 (not implemented) when the backend isn't ready.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin(request, 'admin');
  if (!guard.ok) return adminError(guard.status, guard.error);

  let body: { message?: string };
  try {
    body = await request.json();
  } catch {
    return adminError(400, 'Invalid JSON body.');
  }

  const message = (body.message || '').trim();
  if (!message) {
    return adminError(400, 'A broadcast message is required.');
  }
  if (message.length > 256) {
    return adminError(400, 'Broadcast message is too long (max 256 characters).');
  }

  const botToken = process.env.BOT_API_TOKEN || '';
  try {
    if (BACKEND_URL) {
      const res = await fetch(`${BACKEND_URL}/api/admin/broadcast`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
          'X-Admin-Discord-Id': guard.session.payload.discordId,
        },
        body: JSON.stringify({ message, actor: guard.session.payload.discordUsername }),
        signal: AbortSignal.timeout(8000),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return adminOk({ ok: true, ...data });
      }
      if (res.status === 501 || res.status === 502) {
        return Response.json(
          { notImplemented: true, ok: false, error: 'Broadcast is not available on the backend yet.' },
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
    { notImplemented: true, ok: false, error: 'Broadcast is not available on the backend yet.' },
    { status: 501, headers: { 'Cache-Control': 'no-store' } }
  );
}
