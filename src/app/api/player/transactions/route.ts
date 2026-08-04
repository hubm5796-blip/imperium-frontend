import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const session = await resolveSession(request);
  if (!session.ok) {
    return Response.json(
      { error: session.error, ...('linkRequired' in session ? { linkRequired: true } : {}) },
      { status: session.status },
    );
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/player/transactions?uuid=${encodeURIComponent(session.uuid)}&limit=20`, {
      headers: backendHeaders(),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return Response.json({ error: 'Failed to load' }, { status: res.status });
    return Response.json(await res.json(), { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'Backend unreachable' }, { status: 503 });
  }
}
