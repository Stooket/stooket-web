'use client'

import { startTransition } from 'react'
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
import { Button } from '../ui/button'
import { completeOrder } from '@/services/order'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface CompleteOrderProps {
  order: Order
}

export function CompleteOrder({ order }: CompleteOrderProps) {
  const router = useRouter()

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
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="sm">Complete</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>Proceed to complete purchase?</AlertDialogTitle>
        <AlertDialogDescription>
          Have you got the product and satisfy with it? By proceeding to
          complete, the purchase will be consider as
          &rsquo;completed&rsquo&rsquo; and will have no further action.
        </AlertDialogDescription>
        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Button onClick={handleComplete}>Complete</Button>
          </AlertDialogAction>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
