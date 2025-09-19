'use server'

import { STOOKET_API } from '@/lib/constants'
import * as z from 'zod'
import { getSession } from './session'
import { CancelOrderSchema, CreateOrderSchema } from '@/schemas/order.schema'

export async function createOrder(
  values: z.infer<typeof CreateOrderSchema>,
  product: Product,
) {
  const validatedFields = CreateOrderSchema.safeParse(values)
  const session = await getSession()

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(`${STOOKET_API}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.accessToken}`,
    },
    body: JSON.stringify({
      ...validatedFields.data,
      product_id: product.id,
      seller: product.user.id,
      total_price: product.price, //this should be change to some sort of calculation in future
    }),
  })
  if (response.ok) {
    return {
      success: 'Order created successfully!',
    }
  } else {
    // Try to parse error response, but handle empty responses
    let errorMessage = 'Failed to create order'

    const data = await response.json()
    errorMessage = data.message ?? errorMessage

    return {
      error: errorMessage,
    }
  }
}

export async function confirmOrder(orderId: string) {
  const session = await getSession()
  const currentDate = new Date()

  const url = new URL(`${STOOKET_API}/orders/${orderId}/confirm-order`)
  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.accessToken}`,
    },
    body: JSON.stringify({
      status: 'in-progress',
      completed_at: currentDate,
    }),
  })

  if (response.ok) {
    return {
      success: 'Order completed successfully!',
    }
  }
  let errorMessage = 'Failed to complete order'

  const data = await response.json()
  errorMessage = data.message ?? errorMessage

  return {
    error: errorMessage,
  }
}

export async function completeOrder(orderId: string) {
  const session = await getSession()
  const currentDate = new Date()

  const url = new URL(`${STOOKET_API}/orders/${orderId}/complete-order`)

  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.accessToken}`,
    },
    body: JSON.stringify({
      status: 'completed',
      completed_at: currentDate,
    }),
  })

  if (!response.ok) {
    let errorMessage = 'Failed to complete order'

    const data = await response.json()
    errorMessage = data.message ?? errorMessage

    return {
      error: errorMessage,
    }
  }

  return {
    success: 'Order completed successfully!',
  }
}

export async function cancelOrder(values: z.infer<typeof CancelOrderSchema>) {
  const validatedFields = CancelOrderSchema.safeParse(values)
  const session = await getSession()
  const currentDate = new Date()

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(
    `${STOOKET_API}/orders/${validatedFields.data.id}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify({
        status: 'cancelled',
        cancellation_info: JSON.stringify({
          cancelled_by: validatedFields.data.cancelled_by,
          reason: validatedFields.data.reason,
          cancelled_at: currentDate,
        }),
      }),
    },
  )
  if (response.ok) {
    return {
      success: 'Order has been cancelled!',
    }
  }
  let errorMessage = 'Failed to cancel order'

  const data = await response.json()
  errorMessage = data.message ?? errorMessage

  return {
    error: errorMessage,
  }
}

export async function getOrderById(orderId: string) {
  const session = await getSession()
  const url = new URL(`${STOOKET_API}/orders/${orderId}`)

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.accessToken}`,
    },
    cache: 'no-store',
    next: { revalidate: 0 },
  })

  if (!response.ok) {
    return {
      error: 'Failed to fetch order ID: ' + orderId,
    }
  }

  const data = await response.json()
  return data
}

export async function getOrders({
  limit,
  page,
  status,
}: {
  limit?: number
  page?: number
  status?: 'to-confirm' | 'in-progress' | 'completed' | 'cancelled'
}) {
  const session = await getSession()
  const queryParams = new URLSearchParams()

  //Get all params to append query params in url
  if (limit) queryParams.append('limit', limit.toString())
  if (page) queryParams.append('page', page.toString())
  if (status) queryParams.append('status', status)

  const url = new URL(`${STOOKET_API}/orders`)
  url.search = queryParams.toString()

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${session?.accessToken}`,
    },
    cache: 'no-store',
    next: { revalidate: 0 },
  })

  if (!response.ok) {
    return {
      error: 'Failed to fetch orders',
    }
  }

  const data = await response.json()
  return data
}
