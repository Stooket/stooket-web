'use client'

import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import Image from 'next/image'
import Link from 'next/link'
import { CompleteOrder } from './complete-order'
import { CancelOrder } from './cancel-oder'

interface OrderedProductProps {
  order: Order
}

export function OrderedProduct({ order }: OrderedProductProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between">
        <div className="flex items-baseline gap-4">
          <Link href={`/${order.product.user.username}`}>
            <p className="font-medium">{order.product.user.profile.name}</p>
          </Link>
          <Link
            href={`https://wa.me/6${order.seller.profile.phone_number}`}
            target="_blank"
          >
            <p className="cursor-pointer text-sm underline">Contact Seller</p>
          </Link>
        </div>
        <p className="hidden text-sm md:inline-block">
          {order.status.toUpperCase().replace('-', ' ')}
        </p>
      </div>
      <Separator />
      <Link href={`/order/details/${order.id}`}>
        <div className="flex gap-2 py-2">
          <Image
            className="bg-secondary size-20 rounded-md object-cover"
            src={order.product.thumbnail}
            width={100}
            height={100}
            alt="product image"
          />
          <div>
            <h3 className="line-clamp-2 text-lg">{order.product.title}</h3>
            <p className="text-sm font-light">
              Category: {order.product.category}
            </p>
          </div>
        </div>
      </Link>
      <Separator />
      <div className="bg-secondary flex flex-col items-end gap-8 rounded-md p-3">
        <div className="flex w-full justify-between">
          {order.status.match('to-confirm') ? (
            <div className="flex animate-pulse items-center gap-1 duration-1000">
              <p className="text-xs md:text-sm">Waiting seller confirmation</p>
            </div>
          ) : order.status.match('in-progress') ? (
            <p className="text-xs md:text-sm">In progress</p>
          ) : order.status.match('completed') ? (
            <div>
              <p className="text-xs md:text-sm">Purchase completed</p>
              <p className="text-xs md:text-sm">
                at{' '}
                {order.completed_at &&
                  new Date(order.completed_at).toLocaleString()}
              </p>
            </div>
          ) : order.status.match('cancelled') ? (
            <div>
              <p className="text-xs md:text-sm">
                Cancelled by{' '}
                {order.cancellation_info.cancelled_by === 'seller'
                  ? 'seller'
                  : order.cancellation_info.cancelled_by === 'buyer'
                    ? 'you'
                    : 'system'}
              </p>
              <p className="text-xs md:text-sm">
                at{' '}
                {order.cancellation_info &&
                  new Date(
                    order.cancellation_info.cancelled_at,
                  ).toLocaleString()}
              </p>
            </div>
          ) : null}
          <div className="flex items-baseline justify-end gap-1">
            <p className="text-sm">Total:</p>
            <div className="text-xl md:text-2xl">
              RM{order.total_price.toFixed(2)}
            </div>
          </div>
        </div>
        <div className="space-x-2">
          {!order.status.match('completed') &&
          !order.status.match('cancelled') ? (
            <>
              <CancelOrder orderId={order.id} />
              <CompleteOrder order={order} />

              <Link
                href={`https://wa.me/6${order.seller.profile.phone_number}`}
                target="_blank"
              >
                <Button variant="outline" className="hidden md:inline-block">
                  Contact Seller
                </Button>
              </Link>
            </>
          ) : null}
          {order.status.match('completed') ? (
            <Link href={`/purchase/${order.product.id}`}>
              <Button>Buy Again</Button>
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  )
}
