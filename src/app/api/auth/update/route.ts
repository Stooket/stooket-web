import { updateTokens } from '@/services/session'
import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { accessToken, refreshToken, expiresAt } = body

  if (!accessToken || !refreshToken)
    return new Response('Provide access token and refresh token', {
      status: 401,
    })

  await updateTokens({ accessToken, refreshToken, expiresAt })

  return new Response('OK', { status: 200 })
}
