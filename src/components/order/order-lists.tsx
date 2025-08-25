import { Session } from '@/services/session'
import { PurchasedProduct } from './ordered-product'

interface OrderListsProps {
  orders: Order[]
}

export async function OrderLists({ orders }: OrderListsProps) {
  return (
    <section className="flex flex-col gap-8">
      {orders.length ? (
        orders.map((order) => {
          return <PurchasedProduct key={order.id} order={order} />
        })
      ) : (
        <p>No purchases found...</p>
      )}
    </section>
  )
}
