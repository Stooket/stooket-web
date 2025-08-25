import { OrderLists } from '@/components/order/order-lists'
import { getOrders } from '@/services/order'
import { getSession } from '@/services/session'

export default async function page() {
  const orders = await getOrders({
    filterStatus: 'cancelled',
  })

  return (
    <div className="mt-12">
      <OrderLists orders={orders} />
    </div>
  )
}
