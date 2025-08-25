import { LoaderAnimation } from '@/components/loader-animation'
import { OrderList } from '@/components/order/order-list'
import { getOrders } from '@/services/order'
import { Suspense } from 'react'

export default async function page() {
  const toConfirmOrders = await getOrders({
    filterStatus: 'to-confirm',
  })

  const inProgressOrders = await getOrders({
    filterStatus: 'in-progress',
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
