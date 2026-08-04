import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';

/** POST /api/player/preferences — saves dashboard preferences.
 *
 * Verifies the session and forwards the preference payload to the backend
 * (keyed on the caller's linked MC account) when it is reachable. If the
 * backend does not support preferences yet (or is not configured), the route
 * still returns success so the optimistic client UI is not disturbed —
 * preferences are intentionally non-blocking.
 *
 * Accepted body shape (all optional): {
 *   notifications?: Record<string, boolean>,
 *   accessibility?: Record<string, boolean>,
 *   language?: string,
 * }
 */
export async function POST(request: Request) {
  const session = await resolveSession(request);
  if (!session.ok) {
    return Response.json(
      { error: session.error, ...('linkRequired' in session ? { linkRequired: true } : {}) },
      { status: session.status },
    );
  }

  let body: unknown = null;
  try {
    body = await request.json();
  } catch {
    // No/invalid JSON body — nothing to save, but the session is valid.
    body = null;
  }

  // No backend configured, or backend doesn't support preferences yet.
  // Accept the request so the client keeps its optimistic state.
  if (!BACKEND_URL) {
    return Response.json({ success: true, persisted: false });
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/player/preferences`, {
      method: 'POST',
      headers: backendHeaders(),
      body: JSON.stringify({ uuid: session.uuid, preferences: body }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      // Backend rejected the payload or endpoint is missing — fall back to a
      // soft success so the client UI is unaffected. Preferences are best-effort.
      return Response.json({ success: true, persisted: false });
    }

    return Response.json({ success: true, persisted: true });
  } catch {
    // Backend unreachable — soft success (non-blocking).
    return Response.json({ success: true, persisted: false });
  }
}
