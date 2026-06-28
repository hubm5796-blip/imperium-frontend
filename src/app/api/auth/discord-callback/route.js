export const runtime = 'edge';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return new Response(
      JSON.stringify({ error: 'No authorization code provided' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    // Forward to backend worker
    const response = await fetch('https://api.imperiummc.net/api/auth/discord-callback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Backend auth failed');
    }

    const data = await response.json();

    // Set auth cookie and redirect to dashboard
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
    console.error('Discord callback error:', error);
    return new Response(
      `<html><body>Login failed. <a href="/login">Try again</a></body></html>`,
      { status: 400, headers: { 'Content-Type': 'text/html' } }
    );
  }
}
