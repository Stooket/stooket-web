'use server'

import { STOOKET_API } from '@/lib/constants'
import { getSession } from './session'
import { NewProductSchema } from '@/schemas/product.schema'
import * as z from 'zod'

export async function createProduct(values: z.infer<typeof NewProductSchema>) {
  const validatedFields = NewProductSchema.safeParse(values)
  const session = await getSession()
  const url = new URL(`${STOOKET_API}/products`)

  if (!session?.accessToken) {
    return {
      error: 'You must be logged in to create a product',
    }
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session.accessToken}`,
    },
    body: JSON.stringify(validatedFields.data),
    cache: 'no-store',
  })

  const data = await response.json()

  if (response.ok) {
    return {
      success: 'Product created successfully!',
      id: data.id,
    }
  } else {
    console.error('Failed to create products:', {
      status: response.status,
      statusText: response.statusText,
      url: url.toString(),
      reason: await response.json(),
    })
    return {
      error: data.message || 'Failed to create product',
    }
  }
}

export async function getProducts({
  limit,
  page,
  status,
  category,
  institute,
}: {
  limit?: number
  page?: number
  status?: 'listed' | 'unlisted' | 'sold'
  category?: string
  institute?: number
}) {
  const queryParams = new URLSearchParams()

  //Get all params to append query params in url
  if (limit) queryParams.append('limit', limit.toString())
  if (page) queryParams.append('page', page.toString())
  if (status) queryParams.append('status', status)
  if (category) queryParams.append('category', category)
  if (institute) queryParams.append('institute', institute.toString())

  const url = new URL(`${STOOKET_API}/products`)
  url.search = queryParams.toString()
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
    next: { revalidate: 0 },
  })

  if (!response.ok) {
    console.error('Failed to fetch products:', {
      status: response.status,
      statusText: response.statusText,
      url: url.toString(),
      reason: await response.json(),
    })
    return null
  }

  const data = await response.json()
  return data
}

export async function getProductsByUser(
  userId: string,
  limit?: number,
  page?: number,
): Promise<Product[] | null> {
  const queryParams = new URLSearchParams()
  if (limit) queryParams.append('limit', limit.toString())
  if (page) queryParams.append('page', page.toString())

  const url = new URL(`${STOOKET_API}/products/user/${userId}`)
  url.search = queryParams.toString()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
    next: { revalidate: 0 },
  })

  if (!response.ok) {
    console.error('Failed to fetch products:', {
      status: response.status,
      statusText: response.statusText,
      url: url.toString(),
      reason: await response.json(),
    })
    return null
  }

  const data = await response.json()
  return data
}

export async function getProductById(id: string) {
  const url = new URL(`${STOOKET_API}/products/${id}`)
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    console.error('Failed to fetch product:', {
      status: response.status,
      statusText: response.statusText,
      url: url.toString(),
      reason: await response.json(),
    })
    return null
  }

  return response.json()
}
