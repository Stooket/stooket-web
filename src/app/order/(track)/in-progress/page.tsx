import { LoaderAnimation } from '@/components/loader-animation'
import { OrderList } from '@/components/order/order-list'
import { auth, getSession } from '@/lib/auth'
import { getOrders } from '@/services/order'
import { Session } from 'next-auth'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

export default async function page() {
  const session: Session | null = await getSession()
  if (!session) return notFound()

  const toConfirmOrders = await getOrders(session, {
    status: 'to-confirm',
  })

  const inProgressOrders = await getOrders(session, {
    status: 'in-progress',
  })

  const orders = [...inProgressOrders, ...toConfirmOrders]

  return (
    <div className="mt-12">
      <Suspense fallback={<LoaderAnimation />}>
        <OrderList orders={orders} />
      </Suspense>
    </div>
  )
}
