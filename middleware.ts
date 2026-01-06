import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Middleware for Tigray Tutor AI
 * 
 * Handles:
 * - CORS headers
 * - Security headers
 * - Route redirects for backwards compatibility
 */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  
  // Redirect old /dashboard to new location
  // The old dashboard is now just chat; new dashboard is at /(app)/dashboard
  if (pathname === '/dashboard') {
    // Keep /dashboard working - it will use the route group
    return NextResponse.next();
  }
  
  // Add security and CORS headers
  const response = NextResponse.next();
  
  // CORS
  response.headers.set('Access-Control-Allow-Origin', '*');
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  // Security headers
  response.headers.set('X-DNS-Prefetch-Control', 'on');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and api
    '/((?!_next/static|_next/image|favicon.ico|icons|manifest.json).*)',
  ],
};
