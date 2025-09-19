import MaxWidthWrapper from '@/components/max-width-wrapper'
import OrderNav from '@/components/order/order-nav'
import { getSession } from '@/services/session'
import { unauthorized } from 'next/navigation'

export default async function PurchasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getSession()

  if (!session) return unauthorized()

  return (
    <MaxWidthWrapper className="mt-24">
      <h3 className="text-3xl font-bold">My Purchases</h3>
      <div className="my-10 flex flex-col">
        <OrderNav />
        <div>{children}</div>
      </div>
    </MaxWidthWrapper>
  )
}
