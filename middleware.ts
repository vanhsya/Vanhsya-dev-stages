import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const pathname = url.pathname;

  // Maintenance/Coming Soon gate
  // In development, keep disabled to avoid interfering with HMR and debugging
  const maintenanceEnabled = process.env.NODE_ENV === 'production' && process.env.MAINTENANCE_MODE !== 'false';
  const isComingSoonPath = pathname.startsWith('/coming-soon');
  if (maintenanceEnabled && !isComingSoonPath && request.method === 'GET') {
    const rewriteUrl = new URL('/coming-soon', request.url);
    const res = NextResponse.rewrite(rewriteUrl);
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    res.headers.set('Cache-Control', 'no-store');
    res.headers.set('X-Content-Type-Options', 'nosniff');
    res.headers.set('X-Frame-Options', 'DENY');
    res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    return res;
  }

  // Default pass-through response
  const response = NextResponse.next();

  // Add security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

  // Add CORS headers for API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const origin = request.headers.get('origin') || '';
    const allowed = (process.env.ALLOWED_ORIGINS || '')
      .split(',')
      .map(o => o.trim())
      .filter(Boolean);

    const allowOrigin = allowed.length === 0 ? '*' : (allowed.includes(origin) ? origin : '');

    if (allowOrigin) {
      response.headers.set('Access-Control-Allow-Origin', allowOrigin);
      response.headers.set('Vary', 'Origin, Access-Control-Request-Method, Access-Control-Request-Headers');
      response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
      response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

    if (request.method === 'OPTIONS') {
      return new NextResponse(null, { status: 204, headers: response.headers });
    }
  }
  // Light caching hints for static-like paths (headers only; matcher excludes static assets already)
  if (/\.(?:css|js)$/.test(pathname)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (/\.(?:jpg|jpeg|png|gif|svg|webp|avif|ico)$/.test(pathname)) {
    response.headers.set('Cache-Control', 'public, max-age=86400, s-maxage=31536000');
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets (images, styles, scripts)
     */
    '/((?!api|_next/static|_next/image|_next/webpack-hmr|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|css|js)$).*)',
  ],
};
