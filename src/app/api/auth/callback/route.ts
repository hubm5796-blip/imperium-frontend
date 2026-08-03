import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { signJWT, AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'edge';
export const dynamic = 'force-dynamic';

const CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '1520285608906330293';
// SECURITY (MASTER-PLAN-V2/01-AUDITS/03 §3): the Discord client secret MUST NOT have
// a hardcoded fallback — the previous `|| '2gNWbRl_...'` committed a live secret to
// source. Removed; the route fails loudly if DISCORD_CLIENT_SECRET is unset (rotate
// the leaked secret in the Discord developer portal).
const CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;
const REDIRECT_URI =
  process.env.DISCORD_REDIRECT_URI || 'https://imperiummc.net/api/auth/callback';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const loginUrl = new URL('/login', request.url);

  // Validate OAuth state against the httpOnly cookie set in /api/auth/discord
  // to prevent login CSRF. Any mismatch (or missing cookie) aborts the flow.
  const cookieStore = await cookies();
  const storedState = cookieStore.get('oauth_state')?.value;
  const returnedState = url.searchParams.get('state');
  if (!storedState || storedState !== returnedState) {
    cookieStore.delete('oauth_state');
    return NextResponse.redirect(new URL('/login?error=state_mismatch', request.url));
  }
  cookieStore.delete('oauth_state');

  if (!code) {
    loginUrl.searchParams.set('error', 'missing_code');
    return Response.redirect(loginUrl, 302);
  }

  if (!CLIENT_SECRET) {
    console.error('[auth/callback] DISCORD_CLIENT_SECRET is not set — OAuth cannot complete.');
    loginUrl.searchParams.set('error', 'server_config');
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
    authMethod: 'discord',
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
