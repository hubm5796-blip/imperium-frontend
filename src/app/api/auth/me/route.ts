export const runtime = 'edge';

const JWT_SECRET = 'ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6';

async function verifyJWT(token: string): Promise<Record<string, any> | null> {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [header, body, sig] = parts;
    const data = `${header}.${body}`;
    const key = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(JWT_SECRET),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']
    );
    const sigBytes = Uint8Array.from(atob(sig.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const valid = await crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(data));
    if (!valid) return null;
    return JSON.parse(atob(body));
  } catch { return null; }
}

export async function GET(request: Request) {
  const cookieHeader = request.headers.get('Cookie') || '';
  const cookies: Record<string, string> = {};
  for (const c of cookieHeader.split(';')) {
    const [k, ...v] = c.trim().split('=');
    if (k) cookies[k] = v.join('=');
  }
  const token = cookies['auth_token'];
  if (!token) return Response.json({ discord: null, minecraft: null });

  const payload = await verifyJWT(token);
  if (!payload) return Response.json({ discord: null, minecraft: null });

  return Response.json({
    discord: { id: payload.discordId, username: payload.discordUsername, avatar: payload.discordAvatar },
    minecraft: null,
  });
}
