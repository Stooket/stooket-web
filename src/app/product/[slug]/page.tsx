import MaxWidthWrapper from '@/components/max-width-wrapper'
import { ProductPublicPage } from '@/components/product/product-page'
import { getProuctById } from '@/services/product'
import { getSession } from '@/services/session'
import { notFound } from 'next/navigation'

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProuctById(slug).catch(() => {
    return notFound()
  })
  const session = await getSession()

  return (
    <MaxWidthWrapper>
      <ProductPublicPage product={product} session={session} />
    </MaxWidthWrapper>
  )
}
