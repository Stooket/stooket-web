'use client'

import { FormProvider, useForm } from 'react-hook-form'
import { Button } from '../ui/button'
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
import { useTransition } from 'react'
import { CancelOrderSchema } from '@/schemas/order.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cancelOrder } from '@/services/order'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form'
import { Textarea } from '../ui/textarea'

interface CancelOrderProps {
  orderId: string
}

export function CancelOrder({ orderId }: CancelOrderProps) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<z.infer<typeof CancelOrderSchema>>({
    resolver: zodResolver(CancelOrderSchema),
    defaultValues: {
      reason: '',
      cancelled_by: 'buyer',
      id: orderId,
    },
  })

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
        <FormProvider {...form}>
          <form
            className="space-y-6"
            onSubmit={form.handleSubmit(handleCancel)}
          >
            <FormField
              control={form.control}
              name="reason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason to cancel</FormLabel>
                  <FormControl>
                    <Textarea {...field} placeholder="It is because..." />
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
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}
