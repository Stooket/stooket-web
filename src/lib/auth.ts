import NextAuth, { NextAuthConfig, Session } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { STOOKET_API } from './constants'
import { JWT } from 'next-auth/jwt'
import { cache } from 'react'

let refreshPromise: Promise<any> | null = null

export const config: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        try {
          const response = await fetch(`${STOOKET_API}/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          })

          if (!response.ok) return null

          const data = await response.json()
          return {
            id: data.id,
            email: data.email,
            accessToken: data.accessToken,
            refreshToken: data.refreshToken,
            expiresAt: new Date().getTime() + 20 * 1000,
          }
        } catch (error) {
          console.error('Login error:', error)
          return null
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        return {
          ...token,
          id: user.id,
          email: user.email,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          expiresAt: new Date().getTime() + 20 * 1000,
        }
      }

      if (token.expiresAt && Date.now() < token.expiresAt) return token

      if (!token.refreshToken)
        return { ...token, error: 'RefreshTokenMissing' } as JWT

      console.log('JWT callback returning refreshToken:', token.refreshToken)
      return await refreshAccessToken(token)
    },
    async session({ session, token }) {
      session.user.id = token.sub!
      session.user.email = token.email!
      session.accessToken = token.accessToken
      session.refreshToken = token.refreshToken
      session.expiresAt = token.expiresAt

      console.log('now refresh token :', session.refreshToken)
      return session
    },
  },
  pages: {
    signIn: '/auth/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 3 * 24 * 60 * 60, // 3 days
  },
  secret: process.env.NEXTAUTH_SECRET,
}

async function refreshAccessToken(token: any) {
  try {
    const res = await fetch(`${STOOKET_API}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh: token.refreshToken }),
    })

    if (!res.ok) throw new Error('Refresh failed')

    const newTokens = await res.json()

    return {
      ...token, // copy old token fields
      accessToken: newTokens.accessToken,
      refreshToken: newTokens.refreshToken ?? token.refreshToken,
      expiresAt: Date.now() + 20 * 1000,
      error: undefined,
    }
  } catch (err) {
    console.error('❌ Token refresh failed:', err)
    return {
      ...token,
      accessToken: undefined,
      error: 'RefreshTokenError',
    }
  }
}

export const { handlers, auth, signIn, signOut, unstable_update } =
  NextAuth(config)

export const getSession = cache(async () => {
  return await auth()
})
