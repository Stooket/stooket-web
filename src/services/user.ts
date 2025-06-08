'use server'

import { STOOKET_API } from '@/lib/constants'
import { getSession } from './session'

export async function getUserById(id: string): Promise<User | null> {
  const session = await getSession()

  if (!session?.accessToken) {
    return null
  }

  const response = await fetch(`${STOOKET_API}/users/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.accessToken}`,
    },
  })

  if (response.ok) {
    return await response.json()
  } else {
    return null
  }
}
