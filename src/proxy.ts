import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Next.js 16 renamed the "middleware" file convention to "proxy". Same behavior,
// same matcher — only the filename and function name changed. OpenNext/Workers
// supports this convention (next-on-pages/Pages did not).
// See: https://nextjs.org/docs/messages/middleware-to-proxy
//
// runtime = 'edge' is REQUIRED on Workers/OpenNext: the proxy/middleware runs
// before the request hits a route, and OpenNext only supports the Edge runtime
// for this layer (Node.js middleware is not supported — build fails otherwise).
export const runtime = 'edge';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token');

  if (pathname.startsWith('/dashboard') && !token) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('from', pathname);
    return NextResponse.redirect(url);
  }

  if (pathname === '/login' && token) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    url.search = '';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
