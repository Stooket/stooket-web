import { getProuctById } from '@/services/product'
import { notFound } from 'next/navigation'

export default async function page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = await getProuctById(slug)

  if (!product) return notFound()

  return <div>{JSON.stringify(product)}</div>
}
