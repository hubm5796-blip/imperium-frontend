import { signJWT, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const CLIENT_ID = '1520285608906330293';
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET || '2gNWbRl_gH9n-EMWU_ojRVOpOPdVTLNU';
const REDIRECT_URI =
  process.env.DISCORD_REDIRECT_URI || 'https://imperiummc.net/api/auth/callback';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const loginUrl = new URL('/login', request.url);

  if (!code) {
    loginUrl.searchParams.set('error', 'missing_code');
    return Response.redirect(loginUrl, 302);
  }

  const body = new URLSearchParams({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: 'authorization_code',
    code,
    redirect_uri: REDIRECT_URI,
    scope: 'identify',
  });

  let tokenData: { access_token?: string };
  try {
    const tokenResp = await fetch('https://discord.com/api/oauth2/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    if (!tokenResp.ok) {
      loginUrl.searchParams.set('error', 'token_failed');
      return Response.redirect(loginUrl, 302);
    }
    tokenData = await tokenResp.json();
  } catch {
    loginUrl.searchParams.set('error', 'token_failed');
    return Response.redirect(loginUrl, 302);
  }

  let user: { id: string; username: string; avatar: string | null };
  try {
    const userResp = await fetch('https://discord.com/api/users/@me', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (!userResp.ok) {
      loginUrl.searchParams.set('error', 'user_failed');
      return Response.redirect(loginUrl, 302);
    }
    user = await userResp.json();
  } catch {
    loginUrl.searchParams.set('error', 'user_failed');
    return Response.redirect(loginUrl, 302);
  }

  // Store the avatar HASH (not the URL) so the client can build it via discordAvatarUrl().
  const jwt = await signJWT({
    discordId: user.id,
    discordUsername: user.username,
    discordAvatar: user.avatar ?? null,
  });

  return new Response(null, {
    status: 302,
    headers: {
      'Set-Cookie': `${AUTH_COOKIE}=${jwt}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=604800`,
      Location: new URL('/dashboard', request.url).toString(),
    },
  });
}
