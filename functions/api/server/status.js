export async function onRequestGet({ env }) {
  const count = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get('server:online_count') : null;
  return new Response(JSON.stringify({
    online: count ? parseInt(count) > 0 : false,
    playerCount: count ? parseInt(count) : 0,
    maxPlayers: 200,
    timestamp: Date.now(),
    source: count ? 'kv' : 'unknown',
  }), { headers: { 'Content-Type': 'application/json' } });
}
