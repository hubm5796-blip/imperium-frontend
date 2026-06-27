import { NextResponse } from 'next/server';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Protected player routes
  const protectedRoutes = ['/player', '/staff', '/account'];

  if (protectedRoutes.some(route => pathname.startsWith(route))) {
    const token = request.cookies.get('auth_token');

    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Public auth routes should redirect if already logged in
  if ((pathname === '/login' || pathname === '/register') && request.cookies.get('auth_token')) {
    return NextResponse.redirect(new URL('/player/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/player/:path*',
    '/staff/:path*',
    '/account/:path*',
    '/login',
    '/register',
  ],
};
