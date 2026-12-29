import { NextResponse, type NextRequest } from 'next/server';

const STATIC_PREFIXES = [
  '/_next',
  '/brand',
  '/mantenimiento',
  '/favicon.ico',
  '/icon.jpg',
  '/apple-icon.jpg',
  '/robots.txt',
];

export function middleware(request: NextRequest) {
  // Enabled by default while gutacrew.com is private.
  // Set MAINTENANCE_MODE=false in Vercel env vars (or remove middleware) to reopen publicly.
  const isMaintenance = process.env.MAINTENANCE_MODE !== 'false';
  if (!isMaintenance) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = '/mantenimiento';
  return NextResponse.rewrite(url, { status: 503 });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
};
