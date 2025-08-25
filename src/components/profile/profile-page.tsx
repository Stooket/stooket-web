'use client'

import MaxWidthWrapper from '@/components/max-width-wrapper'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useSearchParams } from 'next/navigation'
import { Session } from '@/services/session'
import { ProfileCard } from './profile-card'
import { ProfileProductList } from './profile-product-list'
import { Suspense } from 'react'
import { LoaderAnimation } from '../loader-animation'

interface ProfileProps {
  session: Session | null
  user: User
  products: Product[]
  className?: string
}

function Profile({ session, user, products, className }: ProfileProps) {
  const searchParams = useSearchParams()
  const tab = searchParams.get('tab')

  if (!session || session.user.id !== user.id) {
    products = products?.filter((e) => {
      return !e.status?.includes('unlisted')
    })
  }

  return (
    <MaxWidthWrapper className={cn('mt-16 lg:mt-24', className)}>
      <div className="flex flex-wrap gap-8">
        <ProfileCard session={session} user={user} className="grid flex-none" />
        <div className="flex w-96 grow flex-col gap-2">
          <ul className="flex flex-row gap-1">
            <li>
              <Link
                href={`/${user.username}`}
                className={cn(
                  'hover:bg-accent px-4 py-2',
                  !tab ? 'border-primary border-b-4 font-medium' : '',
                )}
              >
                Products
              </Link>
            </li>
          </ul>
          <Separator className="bg-primary w-full" />
          <Suspense fallback={<LoaderAnimation />}>
            <ProfileProductList products={products} />
          </Suspense>
        </div>
      </div>
    </MaxWidthWrapper>
  )
}

export default Profile
