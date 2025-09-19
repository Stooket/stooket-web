import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getSession } from './services/session'

export async function middleware(request: NextRequest) {
  const session = await getSession()
  const privateRoutes =
    request.nextUrl.pathname.startsWith('/order') ||
    request.nextUrl.pathname.startsWith('/settings')

  if (!session && privateRoutes) {
    return NextResponse.redirect(new URL('/auth/login', request.url))
  }
  // If there's no access token but there is a refresh token, try to refresh
  // if (session && session?.expiresAt > currentDate.getTime()) {
  //   await refreshToken(session.refreshToken)
  //   const response = NextResponse.next()
  //   return response
  // }

  return NextResponse.next()
}

// Configure which routes should be protected
export const config = {
  matcher: [
    // Add your protected routes here
    '/auth/:path*',
    '/order/:path*',
    '/settings/:path*',
    // Add more protected routes as needed
  ],
}
