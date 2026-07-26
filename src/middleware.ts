import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Server-side cookie gate for protected routes. Note: the dashboard pages
// also perform a client-side auth check via the AuthContext, so this is a
// first line of defense rather than a security boundary.
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token');

  // Protected routes require a session cookie.
  const protectedRoutes = ['/dashboard', '/account', '/staff', '/player'];
  if (protectedRoutes.some((route) => pathname.startsWith(route))) {
    if (!token) {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      url.searchParams.set('from', pathname);
      return NextResponse.redirect(url);
    }
  }

  // Auth pages bounce to dashboard if already logged in.
  if ((pathname === '/login' || pathname === '/register') && token) {
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    url.search = '';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/account/:path*',
    '/staff/:path*',
    '/player/:path*',
    '/login',
    '/register',
  ],
};
