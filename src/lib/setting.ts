'use server'

import { ChangeUsernameSchema } from '@/schemas/setting.schema'
import * as z from 'zod'
import { STOOKET_API } from './constants'
import { getSession } from '../services/session'

export async function changeUsername(
  values: z.infer<typeof ChangeUsernameSchema>,
) {
  const validatedFields = ChangeUsernameSchema.safeParse(values)
  const session = await getSession()

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(`${STOOKET_API}/users/${session?.user.id}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(validatedFields.data),
  })

  if (response.ok) {
    const result = await response.json()
    return {
      success: result.success || 'Username changed successfully!',
    }
  } else {
    const result = await response.json().catch(() => ({}))
    return {
      error: result.error || 'Failed to change username',
    }
  }
}
