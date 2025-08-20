'use client'

import Link from 'next/link'
import { CardWrapper } from '../forms/form-card-wrapper'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Session } from '@/services/session'
import { Button } from '../ui/button'

interface ProductBuyerActionCardProps {
  session: Session
  product: Product
}

export function ProductBuyerActionCard({
  product,
  session,
}: ProductBuyerActionCardProps) {
  return (
    <CardWrapper className="w-full lg:w-[400px]">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href={'/' + product.user.username} scroll={true}>
            <Avatar className="size-12 rounded-sm">
              <AvatarImage
                src={product.user.profile?.image!}
                alt="Profile"
                className="object-cover"
              />
              <AvatarFallback className="bg-secondary size-8 rounded-sm">
                IMG
              </AvatarFallback>
            </Avatar>
          </Link>
          <Link href={'/' + product.user.username} scroll={true}>
            <span className="flex flex-wrap gap-2">
              <p className="font-semibold hover:underline">
                {product.user.profile?.name}
              </p>
              <p className="hover:underline">@{product.user.username}</p>
            </span>
          </Link>
        </div>
        <div>
          <Link
            href={session ? '/purchase/' + product.id : '/login'}
            scroll={true}
          >
            <Button
              type="button"
              className="w-full"
              disabled={product.status === 'sold'}
            >
              {product.status !== 'sold' ? 'Purchase Item' : 'Item Sold'}
            </Button>
          </Link>
        </div>
      </div>
    </CardWrapper>
  )
}
