import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/store/cart-checkout — proxy: multi-item PayNow checkout for a cart. */
export async function POST(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let body: { items?: unknown };
  try {
    body = (await request.json()) as { items?: unknown };
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    return Response.json({ error: 'Cart is empty' }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/store/cart-checkout`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      body: JSON.stringify({ items: body.items }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}
