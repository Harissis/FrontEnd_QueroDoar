import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';


export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === '/') {
    return NextResponse.redirect(new URL('/info', request.url));
  }
}

export const config = {
  matcher: [
 
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
