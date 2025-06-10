import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { refreshToken } from './services/auth'

export async function middleware(request: NextRequest) {
  const accessToken = request.cookies.get('accessToken')?.value
  const refreshTokenCookie = request.cookies.get('refreshToken')?.value

  // If there's no access token but there is a refresh token, try to refresh
  if (!accessToken && refreshTokenCookie) {
    const newAccessToken = await refreshToken(refreshTokenCookie)

    if (newAccessToken) {
      const response = NextResponse.next()

      // Set the new access token in the response
      response.cookies.set('accessToken', newAccessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
      })

      return response
    }
  }

  return NextResponse.next()
}

// Configure which routes should be protected
export const config = {
  matcher: [
    // Add your protected routes here
    '/dashboard/:path*',
    '/profile/:path*',
    // Add more protected routes as needed
  ],
}
