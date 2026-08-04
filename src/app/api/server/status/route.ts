export const runtime = 'nodejs';

export async function GET() {
  // Query the backend API for live server status. Falls back to offline if the backend
  // is unreachable (pre-launch or backend down). Previously this was hardcoded online:false
  // which meant the website always showed "Realm Offline" forever.
  // Default to the production backend so the route works even when BACKEND_URL isn't
  // configured in the deployment env — the backend domain is stable and known.
  const backendUrl = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || 'https://api.imperiummc.net';
  try {
    const res = await fetch(`${backendUrl}/api/server/status`, {
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = await res.json();
      return Response.json({ ...data, source: 'backend', timestamp: Date.now() });
    }
  } catch {
    // Backend unreachable — fall through to default
  }
  return Response.json({
    online: false,
    playerCount: 0,
    maxPlayers: 200,
    timestamp: Date.now(),
    source: 'fallback',
  });
}
