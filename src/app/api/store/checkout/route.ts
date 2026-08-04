import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/store/checkout — proxy to the backend to create a PayNow checkout session. */
export async function POST(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let body: { productId?: string; subscription?: boolean };
  try {
    body = (await request.json()) as { productId?: string; subscription?: boolean };
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  if (!body.productId) {
    return Response.json({ error: 'Missing productId' }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/store/checkout`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      body: JSON.stringify({ productId: body.productId, subscription: Boolean(body.subscription) }),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}
