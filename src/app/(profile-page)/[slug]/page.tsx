import { notFound } from 'next/navigation'
import * as React from 'react'
import { Metadata, ResolvingMetadata } from 'next'
import Profile from '@/components/profile/profile-page'
import { getSession } from '@/services/session'
import { getUserByUsername } from '@/services/user'

type Props = {
  params: { slug: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata(
  { params, searchParams }: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const username = params.slug

  return {
    title: `${username}'s profile`,
  }
}

export default async function page({ params }: Props) {
  const username = params.slug
  const user = await getUserByUsername(username).catch(() => {
    return notFound()
  })
  const session = await getSession()

  return <Profile session={session!} user={user!} />
}
