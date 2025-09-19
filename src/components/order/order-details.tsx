'use client'

import { ArrowLeft, CheckCheck, Clock, XCircle } from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Separator } from '../ui/separator'
import { useRouter } from 'next/navigation'
import { AspectRatio } from '../ui/aspect-ratio'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Session } from '@/services/session'
import { CompleteOrder } from './complete-order'
import { CancelOrder } from './cancel-oder'
import { ConfirmOrder } from './confirm-order'

interface OrderDetailsProps {
  session: Session | null
  order: Order
}

export default function OrderDetails({ session, order }: OrderDetailsProps) {
  const router = useRouter()

  return (
    <main className="mt-24 flex justify-center md:mt-28">
      <Card className="w-full md:w-[700px]">
        <CardHeader>
          <div className="flex items-center justify-between py-2">
            <Button
              variant="outline"
              size="sm"
              className="space-x-1"
              onClick={() => router.back()}
            >
              <ArrowLeft size={16} />
              <p>Back</p>
            </Button>
            <div className="flex h-5 gap-2">
              <p className="hidden text-sm md:inline-flex">
                Purchase ID: {order.id}
              </p>
              <Separator
                orientation="vertical"
                className="hidden md:inline-flex"
              />
              <p className="text-xs font-medium">
                {order.status.toUpperCase().replace('-', ' ')}
              </p>
            </div>
          </div>
          <Separator />
          {order.buyer.id === session?.user.id ? (
            <div className="py-2">
              <h3 className="mb-4 font-medium">Seller Information</h3>
              <div className="flex items-center gap-2">
                <Link href={`/${order.seller.username}`}>
                  <Avatar className="size-10 rounded-sm">
                    <AvatarImage
                      src={order.seller.profile?.image || '/profile.jpg'}
                      alt="Profile"
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-secondary size-8 rounded-sm">
                      IMG
                    </AvatarFallback>
                  </Avatar>
                </Link>
                <Link href={`/${order.seller.username}`}>
                  <p className="font-medium">{order.seller.profile?.name}</p>
                  <p className="text-sm hover:underline">
                    @{order.seller.username}
                  </p>
                </Link>
              </div>
            </div>
          ) : (
            <div className="py-2">
              <h3 className="mb-4 font-medium">Buyer Information</h3>
              <div className="flex items-center gap-2">
                <Link href={`/${order.buyer.username}`}>
                  <Avatar className="size-10 rounded-sm">
                    <AvatarImage
                      src={order.buyer.profile.image!}
                      alt="Profile"
                      className="object-cover"
                    />
                    <AvatarFallback className="bg-secondary size-8 rounded-sm">
                      IMG
                    </AvatarFallback>
                  </Avatar>
                </Link>
                <Link href={`/${order.buyer.username}`}>
                  <p className="font-medium">{order.buyer.profile.name}</p>
                  <p className="text-sm hover:underline">
                    @{order.buyer.username}
                  </p>
                </Link>
              </div>
            </div>
          )}
          <Separator />
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          <div className="flex gap-2 md:gap-4">
            <div className="w-24 md:w-32">
              <AspectRatio ratio={1 / 1}>
                <Image
                  src={order.product.thumbnail!}
                  alt={order.product.title!}
                  fill
                  className="rounded-md object-cover"
                />
              </AspectRatio>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <h3 className="line-clamp-2 text-base font-medium md:text-xl">
                {order.product.title}
              </h3>
              <p className="text-xs md:text-sm">
                Category: {order.product.category}
              </p>
              <p className="text-base md:text-lg">
                RM{order.product.price?.toFixed(2)}
              </p>
            </div>
          </div>
          <Separator />
          <div>
            <h3 className="mb-4 font-medium">Purchase Information</h3>
            <div className="flex flex-col gap-4">
              {order.message ? (
                <div>
                  <h4 className="text-sm font-medium">Message</h4>
                  <p className="text-paragraph text-sm">{order.message}</p>
                </div>
              ) : null}
              <div>
                <h4 className="text-sm font-medium">Meet-up Location</h4>
                <p className="text-paragraph text-sm">{order.location}</p>
              </div>
            </div>
            <p className="mt-8 text-sm">
              Requested on {order.created_at?.toLocaleString()}
            </p>
          </div>
          <Separator />
          <div>
            <Card
              className={cn(
                'border opacity-60 shadow-none dark:bg-transparent',
                order.status === 'in-progress' || order.status === 'to-confirm'
                  ? 'border-sky-500 bg-sky-100'
                  : order.status === 'completed'
                    ? 'border-emerald-500 bg-emerald-100'
                    : order.status === 'cancelled'
                      ? 'border-red-500 bg-red-100'
                      : '',
              )}
            >
              <CardHeader>
                <div className="flex items-start gap-2">
                  {order.status === 'in-progress' ||
                  order.status === 'to-confirm' ? (
                    <div className="flex animate-pulse items-start gap-2 duration-1000">
                      <Clock size={32} className="text-sky-500" />
                      <CardTitle className="text-xl text-sky-500">
                        {order.status === 'in-progress'
                          ? 'Purchase in progress'
                          : 'Waiting for Seller Confirmation'}
                      </CardTitle>
                    </div>
                  ) : order.status === 'completed' ? (
                    <>
                      <CheckCheck size={32} className="text-emerald-500" />
                      <CardTitle className="text-xl text-emerald-500">
                        Purcase completed
                      </CardTitle>
                    </>
                  ) : order.status === 'cancelled' ? (
                    <>
                      <XCircle size={32} className="text-red-500" />
                      <CardTitle className="text-xl text-red-500">
                        Purcase cancelled
                      </CardTitle>
                    </>
                  ) : null}
                </div>
              </CardHeader>
              {order.status === 'completed' ? (
                <CardContent>
                  <p className="text-emerald-600">
                    Completed at {order.completed_at?.toLocaleString()}
                  </p>
                </CardContent>
              ) : order.status === 'cancelled' ? (
                <CardContent>
                  <p className="text-red-500">
                    Cancelled by{' '}
                    {order.cancellation_info.cancelled_by ?? 'system'} at{' '}
                    {order.cancellation_info.cancelled_at?.toLocaleString()}
                  </p>
                  <p className="text-red-500">
                    <span className="font-medium">Reason:</span>{' '}
                    {order.cancellation_info.reason ?? 'null'}
                  </p>
                </CardContent>
              ) : null}
            </Card>
          </div>
          <Separator />
          <div className="mt-4 flex w-full flex-col justify-end gap-2">
            {order.status === 'in-progress' || order.status === 'to-confirm' ? (
              <>
                <CancelOrder orderId={order.id} />
                {order.seller.id !== session?.user.id ? (
                  <Link
                    href={`https://wa.me/6${order.seller.profile?.phone_number}`}
                    target="_blank"
                  >
                    <Button variant="outline" className="w-full py-6">
                      Contact Seller
                    </Button>
                  </Link>
                ) : (
                  <Link
                    href={`https://wa.me/6${order.buyer_phone_number}`}
                    target="_blank"
                  >
                    <Button variant="outline" className="w-full py-6">
                      Contact Buyer
                    </Button>
                  </Link>
                )}

                {order.buyer.id === session?.user.id ? (
                  <CompleteOrder order={order} />
                ) : order.status === 'to-confirm' &&
                  order.seller.id === session?.user.id ? (
                  <ConfirmOrder order={order} />
                ) : null}
              </>
            ) : order.status === 'completed' ? (
              <Link href={`/purchase/${order.product.id}`}>
                <Button className="w-full py-6">Buy Again</Button>
              </Link>
            ) : order.status === 'cancelled' ? null : null}
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
