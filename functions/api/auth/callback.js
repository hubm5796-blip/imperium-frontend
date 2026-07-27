import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode('ImperiumMC_SuperSecret_JWT_2026_a8f3k9m2n7p4q1w6');
const DISCORD_CLIENT_ID = '1520285608906330293';
const DISCORD_CLIENT_SECRET = '2gNWbRl_gH9n-EMWU_ojRVOpOPdVTLNU';
const DISCORD_REDIRECT_URI = 'https://imperiummc.net/api/auth/callback';

export async function onRequestGet({ request }) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  if (!code) return Response.redirect(new URL('/login?error=missing_code', request.url), 302);

  // Exchange code for token
  const body = new URLSearchParams({
    client_id: DISCORD_CLIENT_ID,
    client_secret: DISCORD_CLIENT_SECRET,
    grant_type: 'authorization_code',
    code,
    redirect_uri: DISCORD_REDIRECT_URI,
  });

  const tokenResp = await fetch('https://discord.com/api/oauth2/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!tokenResp.ok) return Response.redirect(new URL('/login?error=token_failed', request.url), 302);
  const tokenData = await tokenResp.json();

  // Get user
  const userResp = await fetch('https://discord.com/api/users/@me', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });

  if (!userResp.ok) return Response.redirect(new URL('/login?error=user_failed', request.url), 302);
  const user = await userResp.json();

  // Create JWT
  const avatar = user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`
    : `https://cdn.discordapp.com/embed/avatars/${parseInt(user.discriminator || '0') % 5}.png`;

  const jwt = await new SignJWT({ discordId: user.id, discordUsername: user.username, discordAvatar: avatar })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(JWT_SECRET);

  return new Response(null, {
    status: 302,
    headers: {
      'Set-Cookie': `auth_token=${jwt}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
      Location: '/dashboard',
    },
  });
}
