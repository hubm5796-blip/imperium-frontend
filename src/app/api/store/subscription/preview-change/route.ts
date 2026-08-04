import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/store/subscription/preview-change — proxy: proration preview, no side effects. */
export async function POST(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;

  if (!BACKEND_URL) {
    return Response.json({ error: 'Backend not configured' }, { status: 503 });
  }

  let body: { targetProductId?: string };
  try {
    body = (await request.json()) as { targetProductId?: string };
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  if (!body.targetProductId) {
    return Response.json({ error: 'Missing targetProductId' }, { status: 400 });
  }

  let res: Response;
  try {
    res = await fetch(`${BACKEND_URL}/api/store/subscription/preview-change`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      body: JSON.stringify({ targetProductId: body.targetProductId }),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }

  const data = await res.json().catch(() => null);
  return Response.json(data, { status: res.status });
}
