import { resolveSession, backendHeaders, BACKEND_URL } from '@/lib/session';

export const runtime = 'nodejs';

/** GET /api/player/profile — proxy to the backend, keyed on the caller's linked MC account. */
export async function GET(request: Request) {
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
    const res = await fetch(
      `${BACKEND_URL}/api/player/profile?uuid=${encodeURIComponent(session.uuid)}`,
      { headers: backendHeaders(), signal: AbortSignal.timeout(8000) },
    );

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return Response.json(
        { error: text || `Backend returned ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return Response.json(data, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return Response.json(
      { error: 'Backend unreachable' },
      { status: 503 }
    );
  }
}
