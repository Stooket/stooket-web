'use server'

import { LoginSchema, RegisterSchema } from '@/schemas/auth.schema'
import { STOOKET_API } from '@/lib/constants'
import * as z from 'zod'
import { randomUUID } from 'crypto'
import { createSession } from './session'

export async function register(values: z.infer<typeof RegisterSchema>) {
  const validatedFields = RegisterSchema.safeParse(values)
  const username = randomUUID()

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

  if (response.ok) {
    return { success: 'User created!' }
  } else {
    return {
      error: 'The user is already existed!',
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
    console.log('Login response:', result)
    const session = await createSession({
      user: {
        id: result.id,
        email: result.email,
      },
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
    })
    console.log('Session created with:', session)
    return {
      success: 'Login successful!',
    }
  } else {
    return {
      error: 'Invalid credentials',
    }
  }
}
