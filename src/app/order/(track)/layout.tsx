import MaxWidthWrapper from '@/components/max-width-wrapper'
import OrderNav from '@/components/order/order-nav'

export default async function PurchasesLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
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
