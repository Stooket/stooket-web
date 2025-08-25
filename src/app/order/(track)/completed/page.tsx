import { OrderLists } from '@/components/order/order-lists'
import { getOrders } from '@/services/order'
import { getSession } from '@/services/session'

export default async function page() {
  const session = await getSession()
  const orders = await getOrders({
    filterStatus: 'completed',
  })

  return (
    <div className="mt-12">
      <OrderLists orders={orders} session={session} />
    </div>
  )
}
