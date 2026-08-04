import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// KEPT AS middleware.ts (not proxy.ts) — required by OpenNext/Cloudflare.
// Next.js 16 renamed this file to proxy.ts and runs it on Node.js, but
// OpenNext's Cloudflare adapter only supports the legacy Edge middleware
// (it errors: "Node.js middleware is not currently supported"). middleware.ts
// still works on Next 16 (deprecation warning) and runs on Edge, which is what
// OpenNext needs. Rename to proxy.ts once OpenNext lands Node.js middleware
// support (tracked: github.com/opennextjs/opennextjs-cloudflare/issues/1279).
// Do NOT add `export const runtime` here either way.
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
