export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const JWT_SECRET = 'ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6';

async function signJWT(payload: Record<string, unknown>): Promise<string> {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const now = Math.floor(Date.now() / 1000);
  const body = btoa(JSON.stringify({ ...payload, iat: now, exp: now + 604800 }));
  const data = `${header}.${body}`;
  const key = await crypto.subtle.importKey(
    'raw', new TextEncoder().encode(JWT_SECRET),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
  const sigB64 = btoa(String.fromCharCode(...new Uint8Array(sig))).replace(/=/g, '');
  return `${data}.${sigB64}`;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code) return Response.redirect(new URL('/login?error=missing_code', request.url), 302);

  const body = new URLSearchParams({
    client_id: '1520285608906330293',
    client_secret: '2gNWbRl_gH9n-EMWU_ojRVOpOPdVTLNU',
    grant_type: 'authorization_code',
    code,
    redirect_uri: 'https://imperiummc.net/api/auth/callback',
  });

  const tokenResp = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!tokenResp.ok) return Response.redirect(new URL('/login?error=token_failed', request.url), 302);
  const tokenData = await tokenResp.json();

  const userResp = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  if (!userResp.ok) return Response.redirect(new URL('/login?error=user_failed', request.url), 302);
  const user = await userResp.json();

  const avatar = user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`
    : `https://cdn.discordapp.com/embed/avatars/0.png`;

  const jwt = await signJWT({ discordId: user.id, discordUsername: user.username, discordAvatar: avatar });

  return new Response(null, {
    status: 302,
    headers: {
      'Set-Cookie': `auth_token=${jwt}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
      Location: '/dashboard',
    },
  });
}
