import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/store/subscription/cancel — proxy: cancel the caller's active donor subscription. */
export async function POST(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/store/subscription/cancel`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}
