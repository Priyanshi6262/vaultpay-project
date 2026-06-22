
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith('/admin');
  const isClientRoute = pathname.startsWith('/client');

  const token = request.cookies.get('vaultpay-session')?.value;
  const userRole = token ? token.split(':')[1] : null;

  
  if ((isAdminRoute || isClientRoute) && !userRole) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  
  if (isAdminRoute && userRole !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  if (isClientRoute && userRole !== 'client') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/client/:path*', '/unauthorized'],
};