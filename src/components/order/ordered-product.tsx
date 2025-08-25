'use client'

import { CheckCheck, Clock3, XSquareIcon } from 'lucide-react'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import Image from 'next/image'
import Link from 'next/link'
import { cancelOrder, completeOrder } from '@/services/order'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { zodResolver } from '@hookform/resolvers/zod'
import { Textarea } from '../ui/textarea'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form'
import { useTransition } from 'react'
import { CancelOrderSchema } from '@/schemas/order.schema'

interface OrderedProductProps {
  order: Order
}

export function PurchasedProduct({ order }: OrderedProductProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const form = useForm<z.infer<typeof CancelOrderSchema>>({
    resolver: zodResolver(CancelOrderSchema),
    defaultValues: {
      reason: '',
      cancelled_by: 'buyer',
      id: order.id,
    },
  })

  function handleComplete() {
    startTransition(() => {
      completeOrder(order.id).then((data) => {
        if (data.error) {
          return toast.info(data.error)
        }
        if (data.success) {
          toast.success(data.success)
          router.push('/order/completed')
          router.refresh()
        }
      })
    })
  }

  const handleCancel = async (values: z.infer<typeof CancelOrderSchema>) => {
    startTransition(() => {
      cancelOrder(values).then((data) => {
        if (data.error) {
          return toast.info(data.error.toString())
        }
        if (data.success) {
          toast.info(data.success)
          router.push('/order/cancelled')
          router.refresh()
        }
      })
    })
  }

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
          Requested on {new Date(order.created_at).toLocaleDateString()}
        </p>
      </div>
      <Separator />
      <Link href={`/purchase/details/${order.id}`}>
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
      <div className="bg-primary-foreground flex flex-col items-end gap-8 rounded-md p-2">
        <div className="flex w-full justify-between">
          {order.status.match('to-confirm') ? (
            <div className="flex animate-pulse items-center gap-1 duration-1000">
              <Clock3 size={16} />
              <p className="text-xs md:text-sm">Waiting seller confirmation</p>
            </div>
          ) : order.status.match('in-progress') ? (
            <div className="flex animate-pulse items-center gap-1 duration-1000">
              <Clock3 size={16} />
              <p className="text-xs md:text-sm">In progress</p>
            </div>
          ) : order.status.match('completed') ? (
            <div className="flex items-center gap-2">
              <CheckCheck size={16} />
              <div>
                <p className="text-xs md:text-sm">Purchase complete!</p>
                <p className="text-xs md:text-sm">
                  {order.completed_at
                    ? new Date(order.completed_at).toLocaleString()
                    : ''}
                </p>
              </div>
            </div>
          ) : order.status.match('cancelled') ? (
            <div className="flex items-center gap-2">
              <XSquareIcon size={16} />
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
                  {new Date(
                    order.cancellation_info.cancelled_by,
                  ).toLocaleString()}
                </p>
              </div>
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
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="link">Cancel</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Cancel Purchase</DialogTitle>
                    <DialogDescription>
                      Having a problem? You have change your mind?
                    </DialogDescription>
                  </DialogHeader>
                  <Form {...form}>
                    <form
                      className="space-y-6"
                      onSubmit={form.handleSubmit(handleCancel)}
                    >
                      <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Product Title</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="It is because..."
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <DialogFooter>
                        <Button type="submit" disabled={isPending}>
                          Cancel Purchase
                        </Button>
                        <DialogClose asChild className="mb-2">
                          <Button type="button" variant="outline">
                            Back
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button size="sm">Complete</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogTitle>
                    Proceed to complete purchase?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Have you got the product and satisfy with it? By proceeding
                    to complete, the purchase will be consider as
                    &rsquo;completed&rsquo&rsquo; and will have no further
                    action.
                  </AlertDialogDescription>
                  <AlertDialogFooter>
                    <AlertDialogAction asChild>
                      <Button onClick={handleComplete}>Complete</Button>
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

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
