import { NextRequest, NextResponse } from 'next/server'
import { verifyToken, getTokenFromHeader } from '@/lib/auth'

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Public routes
  const publicPaths = ['/', '/login', '/register', '/api/auth/login', '/api/auth/register']
  if (publicPaths.some(p => pathname === p || pathname.startsWith('/_next') || pathname.startsWith('/favicon'))) {
    return NextResponse.next()
  }

  // Check API protected routes
  if (pathname.startsWith('/api/')) {
    const authHeader = req.headers.get('authorization') || undefined
    const token = getTokenFromHeader(authHeader) || req.cookies.get('token')?.value

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const payload = verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    // Attach user to headers for route handlers
    const requestHeaders = new Headers(req.headers)
    requestHeaders.set('x-user-id', payload.userId)
    requestHeaders.set('x-user-email', payload.email)

    return NextResponse.next({ request: { headers: requestHeaders } })
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/api/:path*', '/dashboard/:path*', '/admin/:path*']
}
