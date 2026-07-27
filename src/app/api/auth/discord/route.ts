export const runtime = 'edge';

const CLIENT_ID = '1520285608906330293';
const REDIRECT_URI =
  process.env.DISCORD_REDIRECT_URI || 'https://imperiummc.net/api/auth/callback';

export async function GET() {
  const url = new URL('https://discord.com/api/oauth2/authorize');
  url.searchParams.set('client_id', CLIENT_ID);
  url.searchParams.set('redirect_uri', REDIRECT_URI);
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'identify');
  // A non-secret opaque state token helps defend against login CSRF.
  // It is echoed back by Discord and could be validated on callback.
  url.searchParams.set('state', crypto.randomUUID());
  return Response.redirect(url.toString(), 302);
}
