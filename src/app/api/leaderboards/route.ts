export const runtime = 'nodejs';

const BACKEND_URL = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';

/** GET /api/leaderboards?type=denarius — public proxy to backend leaderboards. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const type = url.searchParams.get('type') || 'denarius';

  const validTypes = ['denarius', 'blocks', 'prestige', 'playtime'];
  if (!validTypes.includes(type)) {
    return Response.json(
      { error: `Invalid type. Must be one of: ${validTypes.join(', ')}` },
      { status: 400 }
    );
  }

  if (!BACKEND_URL) {
    return Response.json({ type, entries: [] });
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/leaderboards/${type}?limit=20`, {
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      return Response.json({ type, entries: [] });
    }
    const data = await res.json();
    return Response.json(data, {
      headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' },
    });
  } catch {
    return Response.json({ type, entries: [] });
  }
}
