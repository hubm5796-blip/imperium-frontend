export const runtime = 'edge';

export async function GET() {
  return Response.json({
    online: false,
    playerCount: 0,
    maxPlayers: 200,
    timestamp: Date.now(),
    source: 'static',
  });
}
