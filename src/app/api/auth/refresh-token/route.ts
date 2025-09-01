import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'
import { STOOKET_API } from '@/lib/constants'

export async function POST(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.NEXTAUTH_SECRET,
  })

  if (!token?.refreshToken) {
    return NextResponse.json({ error: 'No refresh token' }, { status: 401 })
  }

  try {
    const refreshRes = await fetch(`${STOOKET_API}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: token.refreshToken }),
    })

    if (!refreshRes.ok) throw new Error('Failed to refresh token')

    const data = await refreshRes.json()

    return NextResponse.json({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken ?? token.refreshToken,
    })
  } catch (e) {
    console.error('Refresh error:', e)
    return NextResponse.json({ error: 'Refresh failed' }, { status: 401 })
  }
}
