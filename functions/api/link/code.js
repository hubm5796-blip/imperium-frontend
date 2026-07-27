import { jwtVerify } from 'jose';
import { nanoid } from 'nanoid';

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
    const code = (nanoid(6)).toUpperCase().replace(/[^A-Z2-9]/g, 'X');
    if (env.IMPERIUM_KV) {
      await env.IMPERIUM_KV.put(`link_code:${code}`, payload.discordId, { expirationTtl: 600 });
    }
    return json({ code, expiresIn: 600, instructions: 'Run /discord link in-game to get your code, then enter it below.' });
  } catch {
    return json({ error: 'Unauthorized' }, 401);
  }
}
