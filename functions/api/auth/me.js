import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode('ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6');

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function parseCookies(request) {
  const cookies = {};
  const header = request.headers.get('Cookie') || '';
  for (const c of header.split(';')) {
    const [k, ...v] = c.trim().split('=');
    if (k) cookies[k] = v.join('=');
  }
  return cookies;
}

export async function onRequestGet({ request, env }) {
  const cookies = parseCookies(request);
  const token = cookies['auth_token'];
  if (!token) return json({ discord: null, minecraft: null });

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const mcUuid = env.IMPERIUM_KV ? await env.IMPERIUM_KV.get(`discord_link:${payload.discordId}`) : null;
    return json({
      discord: { id: payload.discordId, username: payload.discordUsername, avatar: payload.discordAvatar },
      minecraft: mcUuid ? { uuid: mcUuid, linked: true } : null,
    });
  } catch {
    return json({ discord: null, minecraft: null });
  }
}
