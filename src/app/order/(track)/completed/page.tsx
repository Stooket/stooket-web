import { LoaderAnimation } from '@/components/loader-animation'
import { OrderList } from '@/components/order/order-list'
import { auth } from '@/lib/auth'
import { getOrders } from '@/services/order'
import { Session } from 'next-auth'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

export default async function page() {
  const session: Session | null = await auth()
  if (!session) return notFound()

  const orders = await getOrders(session, {
    status: 'completed',
  })

  return (
    <div className="mt-12">
      <Suspense fallback={<LoaderAnimation />}>
        <OrderList orders={orders} />
      </Suspense>
    </div>
  )
}
