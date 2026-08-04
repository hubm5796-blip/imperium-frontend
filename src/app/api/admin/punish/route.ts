import { requireAdmin, adminOk, adminError } from '@/app/api/admin/_guard';

export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/**
 * POST /api/admin/punish — forward a moderation action to the backend.
 *
 * Body: { target: string; action: 'warn'|'mute'|'kick'|'ban'; reason?: string;
 *         duration?: string }
 *
 * Maps to the plugin's WebPanelCommandHandler PUNISH_PLAYER command over Redis.
 * Requires mod privileges (admins also qualify). Ban/kick are intentionally
 * gated at the same level — the route validates server-side, and the UI adds
 * confirmation dialogs for the destructive actions.
 *
 * Returns 501 (not implemented) when the backend hasn't wired up punishment
 * forwarding yet, so the frontend can surface a graceful message instead of a
 * raw network error.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin(request, 'mod');
  if (!guard.ok) return adminError(guard.status, guard.error);

  let body: {
    target?: string;
    action?: string;
    reason?: string;
    duration?: string;
  };
  try {
    body = await request.json();
  } catch {
    return adminError(400, 'Invalid JSON body.');
  }

  const target = (body.target || '').trim();
  const action = (body.action || '').trim().toLowerCase();
  const validActions = new Set(['warn', 'mute', 'kick', 'ban']);
  if (!target) {
    return adminError(400, 'A target player is required.');
  }
  if (!validActions.has(action)) {
    return adminError(400, `Unknown action "${action}".`);
  }
  // Mute/ban require a reason; warn/kick strongly recommend one.
  const reason = (body.reason || '').trim();
  if ((action === 'mute' || action === 'ban') && !reason) {
    return adminError(400, 'A reason is required for mute and ban.');
  }

  const botToken = process.env.BOT_API_TOKEN || '';
  try {
    if (BACKEND_URL) {
      const res = await fetch(`${BACKEND_URL}/api/admin/punish`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(botToken ? { 'X-Bot-Token': botToken } : {}),
          'X-Admin-Discord-Id': guard.session.payload.discordId,
        },
        body: JSON.stringify({
          target,
          action,
          reason,
          duration: body.duration || undefined,
          actor: guard.session.payload.discordUsername,
        }),
        signal: AbortSignal.timeout(9000),
      });

      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        return adminOk({ ok: true, action, target, ...data });
      }
      if (res.status === 501 || res.status === 502) {
        return Response.json(
          { notImplemented: true, ok: false, error: 'Punishment forwarding is not available on the backend yet.' },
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
    { notImplemented: true, ok: false, error: 'Punishment forwarding is not available on the backend yet.' },
    { status: 501, headers: { 'Cache-Control': 'no-store' } }
  );
}
