import MaxWidthWrapper from '@/components/max-width-wrapper'
import { ProductPublicPage } from '@/components/product/product-page'
import { getProductById } from '@/services/product'
import { getSession } from '@/services/session'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product: Product = await getProductById(slug)
  return {
    title: `${product?.title}`,
  }
}

export default async function page({ params }: PageProps) {
  const { slug } = await params
  const product = await getProductById(slug).catch(() => {
    return notFound()
  })
  const session = await getSession()

  return (
    <MaxWidthWrapper>
      <ProductPublicPage product={product} session={session} />
    </MaxWidthWrapper>
  )
}
