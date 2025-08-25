import { notFound } from 'next/navigation'
import * as React from 'react'
import { Metadata } from 'next'
import { getSession } from '@/services/session'
import { getProductById } from '@/services/product'
import NewOrderForm from '@/components/forms/order/new-order-form'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product: Product = await getProductById(slug)
  return {
    title: `Buy ${product?.title}`,
  }
}

export default async function page({ params }: PageProps) {
  const { slug } = await params
  const product: Product = await getProductById(slug).catch(() => {
    return notFound()
  })
  const session = await getSession()

  return <NewOrderForm product={product} />
}
