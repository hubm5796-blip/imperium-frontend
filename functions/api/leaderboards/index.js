export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const type = url.searchParams.get('type') || 'denarius';
  const cached = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`leaderboard:${type}`, 'json') : null;
  return new Response(JSON.stringify({ type, entries: cached || [] }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
