import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/store/gift-checkout — proxy: create a checkout session that delivers to another player. */
export async function POST(request: Request) {
  let auth;
  try {
    auth = await requireLinkedSession(request);
  } catch {
    return Response.json({ error: 'Authentication failed' }, { status: 401 });
  }
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let body: { productId?: string; recipientUsername?: string };
  try {
    body = (await request.json()) as { productId?: string; recipientUsername?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  if (!body.productId) {
    return Response.json({ error: 'Missing productId' }, { status: 400 });
  }
  const recipientUsername = (body.recipientUsername ?? '').trim();
  if (!recipientUsername) {
    return Response.json({ error: 'Missing recipientUsername' }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/store/gift-checkout`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      body: JSON.stringify({ productId: body.productId, recipientUsername }),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  // Safely parse the backend response — it should be JSON, but Cloudflare or the
  // Worker runtime can sometimes return HTML/text error pages instead.
  const text = await res.text();
  let data: unknown = null;
  try {
    data = JSON.parse(text);
  } catch {
    // Backend returned non-JSON (e.g. a Cloudflare error page) — surface a clean error
    return Response.json(
      { error: `Backend returned ${res.status}: ${text.slice(0, 200)}` },
      { status: res.status },
    );
  }
  return Response.json(data, { status: res.status });
}
