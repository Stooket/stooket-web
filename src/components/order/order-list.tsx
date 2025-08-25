import { OrderedProduct } from './ordered-product'

interface OrderListsProps {
  orders: Order[]
}

export async function OrderList({ orders }: OrderListsProps) {
  return (
    <section className="flex flex-col gap-8">
      {orders.length ? (
        orders.map((order) => {
          return <OrderedProduct key={order.id} order={order} />
        })
      ) : (
        <p>No purchases found...</p>
      )}
    </section>
  )
}
