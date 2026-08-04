import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** GET /api/player/lookup?username=... — resolve a gift recipient's username to a UUID. */
export async function GET(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const username = (searchParams.get('username') ?? '').trim();
  if (!username) {
    return Response.json({ error: 'Missing username query parameter' }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(
      `${BACKEND_URL}/api/player/lookup?username=${encodeURIComponent(username)}`,
      {
        headers: storeBackendHeaders(auth.session.mcUuid),
        signal: AbortSignal.timeout(8000),
      }
    );
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}
