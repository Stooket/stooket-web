'use server'

import { STOOKET_API } from '@/lib/constants'
import { getSession } from './session'
import { NewProductSchema } from '@/schemas/product.schema'
import * as z from 'zod'

export async function createProduct(values: z.infer<typeof NewProductSchema>) {
  const validatedFields = NewProductSchema.safeParse(values)
  const session = await getSession()

  if (!session?.accessToken) {
    return {
      error: 'You must be logged in to create a product',
    }
  }

  const response = await fetch(`${STOOKET_API}/products`, {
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
    return {
      error: data.message || 'Failed to create product',
    }
  }
}

export async function getProducts(
  limit?: number,
  page?: number,
): Promise<Product[] | null> {
  const queryParams = new URLSearchParams()
  if (limit) queryParams.append('limit', limit.toString())
  if (page) queryParams.append('page', page.toString())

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
    })
    return null
  }

  const data = await response.json()
  return data
}

export async function getProductById(id: string) {
  const response = await fetch(`${STOOKET_API}/products/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    return null
  }

  return response.json()
}
