import { NextRequest, NextResponse } from 'next/server';
import { API_URL } from '@/lib/api';

// Use the Node.js runtime so we can freely read raw Set-Cookie headers
// from the upstream response and re-attach them (edge runtime collapses
// multiple Set-Cookie headers which complicates cookie forwarding).
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * Proxy for the Discord OAuth callback.
 *
 * Discord redirects the user here with ?code=... We forward the code to the
 * backend, which exchanges it for a Discord session. The backend returns a
 * Set-Cookie header that we forward verbatim to set the session on our domain,
 * then redirect the user to /dashboard.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=missing_code', origin));
  }

  const backendUrl = new URL('/api/auth/discord/callback', API_URL);
  backendUrl.searchParams.set('code', code);
  if (state) backendUrl.searchParams.set('state', state);

  let backendRes: Response;
  try {
    backendRes = await fetch(backendUrl.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      redirect: 'manual',
    });
  } catch {
    return NextResponse.redirect(new URL('/login?error=backend_unreachable', origin));
  }

  if (!backendRes.ok) {
    return NextResponse.redirect(new URL('/login?error=callback_failed', origin));
  }

  // Forward the session cookie(s) issued by the backend onto our own domain.
  const setCookies = backendRes.headers.getSetCookie?.() ?? [];
  const redirect = NextResponse.redirect(new URL('/dashboard', origin), 303);

  for (const cookie of setCookies) {
    redirect.headers.append('Set-Cookie', cookie);
  }

  // If the backend didn't expose Set-Cookie, still proceed to the dashboard;
  // the client-side AuthContext will reconcile the auth state.
  return redirect;
}
