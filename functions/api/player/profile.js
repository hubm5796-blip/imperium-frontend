import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode('ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6');

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
}

export async function onRequestGet({ request, env }) {
  const cookies = Object.fromEntries(
    (request.headers.get('Cookie') || '').split(';').map(c => c.trim().split('=')).filter(([k]) => k)
  );
  const token = cookies['auth_token'];
  if (!token) return json({ error: 'Unauthorized' }, 401);

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const mcUuid = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`discord_link:${payload.discordId}`) : null;
    if (!mcUuid) return json({ error: 'Account not linked' }, 403);

    const data = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`player:${mcUuid}`, 'json') : null;
    if (data) return json(data);
    return json({ error: 'Player data not yet synced', uuid: mcUuid }, 404);
  } catch {
    return json({ error: 'Unauthorized' }, 401);
  }
}
