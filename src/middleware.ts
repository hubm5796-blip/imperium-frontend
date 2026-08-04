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

  // Block /dashboard without a cookie. (The cookie's validity is checked by
  // /api/auth/me + requireAuth — middleware only gates on presence so a stale
  // cookie doesn't hard-block, it just lets the page load and AuthContext
  // surfaces the real auth state.)
  if (pathname.startsWith('/dashboard') && !token) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('from', pathname);
    return NextResponse.redirect(url);
  }

  // NOTE: we deliberately do NOT redirect /login -> /dashboard when a cookie is
  // present. A stale/invalid cookie (e.g. JWT_SECRET rotated, or an old session)
  // would trap the user on /dashboard with no way back to /login to re-auth.
  // The login page itself checks auth via AuthContext and can redirect if the
  // session is genuinely valid.

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
};
