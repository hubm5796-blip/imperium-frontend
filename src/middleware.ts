import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// NOTE: kept as middleware.ts (not proxy.ts) for @cloudflare/next-on-pages.
// next-on-pages does not recognize the Next 16 proxy.ts convention and fails
// with "routes not configured to run with the Edge Runtime: /_middleware".
// middleware.ts still works on Next 16 (deprecation warning only). When we
// migrate to Workers + OpenNext this can become proxy.ts.
export function middleware(request: NextRequest) {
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

