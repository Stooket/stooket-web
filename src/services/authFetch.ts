import { getSession } from 'next-auth/react'
import { refreshToken } from './auth'

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>
}
export const authFunction = async (
  url: string | URL,
  options: FetchOptions = {},
) => {
  let session = await getSession()
  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${session?.accessToken}`,
  }
  const response = await fetch(url, options)

  if (response.status === 401) {
    if (!session?.refreshToken) throw new Error('Refresh Token not found')

    const newAccessToken = await refreshToken(session.refreshToken)

    session = await getSession()

    if (newAccessToken) {
      options.headers.Authorization = `Bearer ${newAccessToken}`
    }
  }
  return response
}
