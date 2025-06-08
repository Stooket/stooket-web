'use server'

import { STOOKET_API } from '@/lib/constants'
import type { UserType } from '@/types/user'
import { getSession } from './session'

export async function getUserById(id: string): Promise<UserType | null> {
  const session = await getSession()
  const response = await fetch(`${STOOKET_API}/users/${id}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  })

  console.log(response.json())

  if (response.ok) {
    return await response.json()
  } else {
    return null
  }
}
