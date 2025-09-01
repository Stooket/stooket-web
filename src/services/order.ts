'use server'

import { STOOKET_API } from '@/lib/constants'
import * as z from 'zod'
import { CancelOrderSchema, CreateOrderSchema } from '@/schemas/order.schema'
import { auth, unstable_update } from '@/lib/auth'
import { Session } from 'next-auth'

export async function createOrder(
  session: Session,
  values: z.infer<typeof CreateOrderSchema>,
  product: Product,
) {
  const validatedFields = CreateOrderSchema.safeParse(values)

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    }
  }

  const response = await fetch(`${STOOKET_API}/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
      'Content-Type': 'application/json',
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
    try {
      const data = await response.json()
      errorMessage = data.message || errorMessage
    } catch (error) {
      // If response is empty or not JSON, use default error message
      console.error('Failed to parse error response:', error)
    }

    return {
      error: errorMessage,
    }
  }
}

export async function confirmOrder(session: Session, orderId: string) {
  const currentDate = new Date()

  const url = new URL(`${STOOKET_API}/orders/${orderId}/confirm-order`)
  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
      'Content-Type': 'application/json',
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
  } else {
    let errorMessage = 'Failed to complete order'
    try {
      const data = await response.json()
      errorMessage = data.message || errorMessage
    } catch (error) {
      console.error('Failed to parse error response:', error)
    }

    return {
      error: errorMessage,
    }
  }
}

export async function completeOrder(session: Session, orderId: string) {
  const currentDate = new Date()

  const url = new URL(`${STOOKET_API}/orders/${orderId}/complete-order`)

  const response = await fetch(url, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      status: 'completed',
      completed_at: currentDate,
    }),
  })

  if (!response.ok) {
    let errorMessage = 'Failed to complete order'
    try {
      const data = await response.json()
      errorMessage = data.message || errorMessage
    } catch (error) {
      console.error('Failed to parse error response:', error)
    }
    return {
      error: errorMessage,
    }
  }

  return {
    success: 'Order completed successfully!',
  }
}

export async function cancelOrder(
  session: Session,
  values: z.infer<typeof CancelOrderSchema>,
) {
  const validatedFields = CancelOrderSchema.safeParse(values)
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
        Authorization: `Bearer ${session?.accessToken}`,
        'Content-Type': 'application/json',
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
  } else {
    let errorMessage = 'Failed to cancel order'
    try {
      const data = await response.json()
      errorMessage = data.message || errorMessage
    } catch (error) {
      console.error('Failed to parse error response:', error)
    }

    return {
      error: errorMessage,
    }
  }
}

export async function getOrders(
  session: Session,
  params: {
    limit?: number
    page?: number
    status?: 'to-confirm' | 'in-progress' | 'completed' | 'cancelled'
  },
) {
  const queryParams = new URLSearchParams()
  if (params?.limit) queryParams.append('limit', params.limit.toString())
  if (params?.page) queryParams.append('page', params.page.toString())
  if (params?.status) queryParams.append('status', params.status)

  const url = new URL(`${STOOKET_API}/orders`)
  url.search = queryParams.toString()

  let response = await fetch(url, {
    method: 'GET',
    headers: { Authorization: `Bearer ${session?.accessToken}` },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch orders: ${response.statusText}`)
  }

  return response.json()
}
