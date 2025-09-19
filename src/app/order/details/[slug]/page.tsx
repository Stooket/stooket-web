import MaxWidthWrapper from '@/components/max-width-wrapper'
import OrderDetails from '@/components/order/order-details'
import { getOrderById } from '@/services/order'
import { getSession } from '@/services/session'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ slug: string }>
}

export default async function page({ params }: PageProps) {
  const { slug } = await params
  const order = await getOrderById(slug)
  const session = await getSession()

  if (!order) return notFound()

  return (
    <MaxWidthWrapper className="mt-16 md:mt-24">
      <OrderDetails session={session} order={order} />
    </MaxWidthWrapper>
  )
}
