'use server'

import { jwtVerify, SignJWT } from 'jose'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { JWT_SECRET } from '../lib/constants'

export type Session = {
  user: {
    id: string
    email: string
  }
  accessToken: string
  refreshToken: string
  expiresAt: number
}

const secretKey = JWT_SECRET
const encodedKey = new TextEncoder().encode(secretKey)

export async function createSession(payload: Session) {
  const expiredAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

  const session = await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(encodedKey)

  return (await cookies()).set('session', session, {
    httpOnly: true,
    secure: true,
    expires: expiredAt,
    sameSite: 'lax',
    path: '/',
  })
}

export async function getSession() {
  const cookie = (await cookies()).get('session')?.value
  if (!cookie) return null

  const { payload } = await jwtVerify(cookie, encodedKey, {
    algorithms: ['HS256'],
  })

  if (!payload) {
    redirect('/auth/login')
  }

  return payload as Session
}

export async function deleteSession() {
  await (await cookies()).delete('session')
  return null
}

export async function updateTokens({
  accessToken,
  refreshToken,
  expiresAt,
}: {
  accessToken: string
  refreshToken: string
  expiresAt: number
}) {
  const cookie = (await cookies()).get('session')?.value
  if (!cookie) return null

  const { payload } = await jwtVerify<Session>(cookie, encodedKey)

  if (!payload) throw new Error('Session not found')

  const newPayload: Session = {
    user: {
      ...payload.user,
    },
    accessToken,
    refreshToken,
    expiresAt,
  }

  await createSession(newPayload)
}
