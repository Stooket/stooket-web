'use server'

import { LoginSchema, RegisterSchema } from '@/schemas/auth.schema'
import { STOOKET_API, STOOKET_WEB_URL } from '@/lib/constants'
import * as z from 'zod'
// import { randomUUID } from 'crypto'
import { createSession } from './session'

export async function register(values: z.infer<typeof RegisterSchema>) {
  const validatedFields = RegisterSchema.safeParse(values)
  const username = Math.random().toString()

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(`${STOOKET_API}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ ...validatedFields.data, username }),
  })

  const data = await response.json()

  if (response.ok) {
    return { success: 'User created!' }
  } else {
    return {
      error: data.message,
    }
  }
}

export async function login(values: z.infer<typeof LoginSchema>) {
  const validatedFields = LoginSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(`${STOOKET_API}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(validatedFields.data),
  })
  if (response.ok) {
    const result = await response.json()
    await createSession({
      user: {
        id: result.id,
        email: result.email,
      },
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    })
    return {
      success: 'Login successful!',
    }
  } else {
    return {
      error: 'Invalid credentials',
    }
  }
}

export const refreshToken = async (oldRefreshToken: string) => {
  try {
    const response = await fetch(`${STOOKET_API}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${oldRefreshToken}`,
      },
    })

    if (!response.ok) {
      throw new Error('Failed to refresh token' + response.statusText)
    }

    const { accessToken, refreshToken } = await response.json()
    // update session with new tokens
    const updateRes = await fetch(`${STOOKET_WEB_URL}/api/auth/update`, {
      method: 'POST',
      body: JSON.stringify({
        accessToken,
        refreshToken,
      }),
    })
    if (!updateRes.ok) throw new Error('Failed to update the tokens')

    return accessToken
  } catch (err) {
    console.error('Refresh Token failed:', err)
    return null
  }
}
