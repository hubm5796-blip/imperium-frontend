import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';

export const runtime = 'nodejs';

/** POST /api/tickets/submit — submit a support ticket */
export async function POST(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;
  if (!BACKEND_URL) return Response.json({ error: 'Backend not configured' }, { status: 503 });

  let body: { category?: string; subject?: string; body?: string };
  try { body = (await request.json()) as typeof body; } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/tickets`, {
      method: 'POST',
      headers: storeBackendHeaders(auth.session.mcUuid),
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(10000),
    });
    const data = await res.text();
    try { return Response.json(JSON.parse(data), { status: res.status }); }
    catch { return Response.json({ error: 'Backend error' }, { status: res.status }); }
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}
