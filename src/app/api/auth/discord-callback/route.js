export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return new Response('No code provided', { status: 400 });
  }

  try {
    const response = await fetch('https://api.imperiummc.net/api/auth/discord-callback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });

    const text = await response.text();

    if (!response.ok) {
      return new Response(`Backend error: ${response.status} - ${text}`, { status: 400 });
    }

    const data = JSON.parse(text);
    const setCookieHeader = response.headers.get('Set-Cookie');
    const headers = { 'Content-Type': 'text/html' };
    if (setCookieHeader) {
      headers['Set-Cookie'] = setCookieHeader;
    }

    return new Response(
      `<html><body>Redirecting...<script>window.location.href='/player/dashboard';</script></body></html>`,
      { status: 200, headers }
    );
  } catch (error) {
    return new Response(`Error: ${error.message}`, { status: 400 });
  }
}
