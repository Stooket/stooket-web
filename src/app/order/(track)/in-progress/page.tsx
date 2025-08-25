import { OrderLists } from '@/components/order/order-lists'
import { getOrders } from '@/services/order'

export default async function page() {
  const orders = await getOrders({
    filterStatus: 'to-confirm',
  })

  return (
    <div className="mt-12">
      <OrderLists orders={orders} />
    </div>
  )
}
