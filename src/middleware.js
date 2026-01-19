import { NextResponse } from 'next/server';

export function middleware(request) {
  // Check if the request is for a protected route
  if (request.nextUrl.pathname.startsWith('/add-item')) {
    // Check for auth cookie
    const authCookie = request.cookies.get('auth');
    
    if (!authCookie || authCookie.value !== 'true') {
      // Redirect to login if not authenticated
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/add-item/:path*']
};