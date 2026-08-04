import { AUTH_COOKIE } from '@/lib/jwt';

export const runtime = 'nodejs';

function clearSession(request: Request): Response {
  const isApi =
    new URL(request.url).pathname.startsWith('/api/') ||
    request.headers.get('accept')?.includes('application/json');

  if (isApi) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Set-Cookie': `${AUTH_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
      },
    });
  }

  return new Response(null, {
    status: 302,
    headers: {
      'Set-Cookie': `${AUTH_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
      Location: '/',
    },
  });
}

export async function GET(request: Request) {
  return clearSession(request);
}

export async function POST(request: Request) {
  return clearSession(request);
}
