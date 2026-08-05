import { requireLinkedSession, storeBackendHeaders, BACKEND_URL } from '@/lib/storeAuth';
export const runtime = 'nodejs';
export async function GET(request: Request) {
  const auth = await requireLinkedSession(request);
  if (!auth.ok) return auth.response;
  if (!BACKEND_URL) return Response.json({ error: 'Backend not configured' }, { status: 503 });
  const url = new URL(request.url);
  const qs = url.searchParams.toString();
  try {
    const res = await fetch(`${BACKEND_URL}/api/marketplace/listings${qs ? '?' + qs : ''}`, {
      headers: storeBackendHeaders(auth.session.mcUuid), signal: AbortSignal.timeout(10000),
    });
    const data = await res.text();
    try { return Response.json(JSON.parse(data), { status: res.status }); }
    catch { return Response.json({ error: 'Backend error' }, { status: res.status }); }
  } catch { return Response.json({ error: 'Backend unreachable' }, { status: 503 }); }
}
