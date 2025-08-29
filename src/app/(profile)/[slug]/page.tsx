import { notFound } from 'next/navigation'
import * as React from 'react'
import { Metadata } from 'next'
import Profile from '@/components/profile/profile-page'
import { getSession } from '@/services/session'
import { getUserByUsername } from '@/services/user'
import { getProductsByUser } from '@/services/product'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  return {
    title: `${slug}'s profile`,
  }
}

export default async function page({ params }: PageProps) {
  const { slug } = await params
  const user = await getUserByUsername(slug).catch(() => {
    return notFound()
  })
  const products = await getProductsByUser(user.id)
  const session = await getSession()

  return <Profile session={session!} user={user!} products={products!} />
}
