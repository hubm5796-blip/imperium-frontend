export const runtime = 'edge';

export async function GET() {
  const url = new URL('https://discord.com/api/oauth2/authorize');
  url.searchParams.set('client_id', '1520285608906330293');
  url.searchParams.set('redirect_uri', 'https://imperiummc.net/api/auth/callback');
  url.searchParams.set('response_type', 'code');
  url.searchParams.set('scope', 'identify');
  return Response.redirect(url.toString(), 302);
}
