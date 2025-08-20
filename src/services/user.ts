'use server'

import { STOOKET_API } from '@/lib/constants'
import axios from 'axios'

export async function getUserById(id: string): Promise<User> {
  const response = await axios
    .get(`${STOOKET_API}/users/${id}`)
    .then((response): User => {
      return response.data
    })
    .catch((error) => {
      throw new Error('Unnable to get user:', error)
    })

  return response
}

export async function getUserByUsername(username: string): Promise<User> {
  const response = await axios
    .get(`${STOOKET_API}/users/username/${username}`)
    .then((response): User => {
      return response.data
    })
    .catch((error) => {
      throw new Error('Unnable to get user:', error)
    })

  return response
}
