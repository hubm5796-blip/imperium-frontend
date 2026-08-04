import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';

/** POST /api/player/unlink — removes the Discord link on the caller's MC account.
 *
 * Resolves the session to its linked MC account and sends the DELETE keyed on
 * `uuid` (a query param, matching the backend's actual DELETE /api/link
 * contract — the previous discord_id-in-the-body version never matched what
 * the backend reads and was silently broken).
 */
export async function POST(request: Request) {
  const session = await resolveSession(request);
  if (!session.ok) {
    return Response.json(
      { error: session.error, ...('linkRequired' in session ? { linkRequired: true } : {}) },
      { status: session.status },
    );
  }

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/link?uuid=${encodeURIComponent(session.uuid)}`, {
      method: 'DELETE',
      headers: backendHeaders(),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return Response.json({ error: 'Unlink failed' }, { status: res.status });
    }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}
