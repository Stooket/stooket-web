'use client'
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
import { Button } from '../ui/button'
import { startTransition } from 'react'
import { confirmOrder } from '@/services/order'
import { toast } from 'sonner'

interface ConfirmOrderProps {
  order: Order
}

export function ConfirmOrder({ order }: ConfirmOrderProps) {
  const router = useRouter()

  const handleConfirm = (id: string) => {
    startTransition(() => {
      confirmOrder(id)
        .then((data) => {
          if (data.error) {
            return toast.info(data.error)
          }
          if (data.success) {
            toast.success(data.success)
            router.refresh()
          }
        })
        .catch(() => {
          toast.error('Something went wrong!')
        })
    })
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button className="w-full py-6">Confirm</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogTitle>
          Are you sure to confirm this request?
        </AlertDialogTitle>
        <AlertDialogDescription>
          Confirm purchase request of product {order.product.title} by @
          {order.buyer.username}
        </AlertDialogDescription>

        <AlertDialogFooter>
          <AlertDialogAction asChild>
            <Button onClick={() => handleConfirm(order.id)}>Confirm</Button>
          </AlertDialogAction>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
