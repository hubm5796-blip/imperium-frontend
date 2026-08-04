import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// NOTE: kept as middleware.ts (not proxy.ts) for @cloudflare/next-on-pages
// compatibility — that adapter predates Next.js 16's middleware->proxy rename
// and may not recognize proxy.ts. Next.js 16 still supports middleware.ts
// (emits a deprecation warning) so this works on both adapters.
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
