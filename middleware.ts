import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_COOKIE_NAME = 'gutacrew_admin_bypass';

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
  // Set MAINTENANCE_MODE=false in Vercel env vars to reopen publicly.
  const isMaintenance = process.env.MAINTENANCE_MODE !== 'false';
  if (!isMaintenance) {
    return NextResponse.next();
  }

  const expectedToken = (process.env.ADMIN_BYPASS_TOKEN ?? '').trim();
  const providedKey = request.nextUrl.searchParams.get('admin_key')?.trim();

  // 1. Admin unlock via private URL: /?admin_key=<TOKEN>
  if (expectedToken && providedKey && providedKey === expectedToken) {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.searchParams.delete('admin_key');
    const res = NextResponse.redirect(cleanUrl);
    res.cookies.set(ADMIN_COOKIE_NAME, expectedToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    return res;
  }

  // 2. Admin logout to preview public maintenance screen: /?admin_logout=1
  if (request.nextUrl.searchParams.get('admin_logout') === '1') {
    const cleanUrl = request.nextUrl.clone();
    cleanUrl.searchParams.delete('admin_logout');
    const res = NextResponse.redirect(cleanUrl);
    res.cookies.delete(ADMIN_COOKIE_NAME);
    return res;
  }

  // 3. Valid admin cookie bypasses maintenance across the entire site (including /recap & /api)
  const cookieToken = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (expectedToken && cookieToken && cookieToken === expectedToken) {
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
