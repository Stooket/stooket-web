import { notFound } from 'next/navigation'
import * as React from 'react'
import { Metadata } from 'next'
import Profile from '@/components/profile/profile-page'
import { getSession } from '@/services/session'
import { getUserByUsername } from '@/services/user'
import { getProductsByUser } from '@/services/product'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  return {
    title: `${slug}'s profile`,
  }
}

export default async function page({ params }: Props) {
  const { slug } = await params
  const user = await getUserByUsername(slug).catch(() => {
    return notFound()
  })
  const products = await getProductsByUser(user.id)
  const session = await getSession()

  console.log(products)

  return <Profile session={session!} user={user!} products={products!} />
}
