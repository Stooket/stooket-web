'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { CreateOrderSchema } from '@/schemas/order.schema'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { CardWrapper } from '@/components/forms/form-card-wrapper'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Loader2 } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import MaxWidthWrapper from '@/components/max-width-wrapper'
import { Textarea } from '@/components/ui/textarea'
import Image from 'next/image'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import Link from 'next/link'
import { FormError } from '../form-error'
import { createOrder } from '@/services/order'
import { toast } from 'sonner'
import { LinkButton } from '@/components/ui/link-button'
import { Agreement } from '../agreement'

interface NewOrderFormProps {
  product: Product
}

function NewOrderForm({ product }: NewOrderFormProps) {
  const [error, setError] = useState<string | undefined>('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()
  const date = new Date()
  const dateNow = date.toLocaleDateString('en-UK', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const form = useForm<z.infer<typeof CreateOrderSchema>>({
    resolver: zodResolver(CreateOrderSchema),
    defaultValues: {
      buyer_phone_number: '',
      message: '',
      location: '',
    },
  })

  const onSubmit = (values: z.infer<typeof CreateOrderSchema>) => {
    startTransition(() => {
      createOrder(values, product)
        .then((data) => {
          if (data?.error) {
            setError(data.error as string)
          }

          if (data?.success) {
            setError('')
            form.reset()
            toast.success(data.success)
            router.push('/order/in-progress')
            router.refresh()
          }
        })
        .catch(() => setError('Something went wrong'))
    })
  }
  return (
    <MaxWidthWrapper>
      <div className="mt-16 flex flex-wrap justify-center gap-4 gap-y-8 md:mt-32">
        <div className="flex w-full flex-col gap-4 md:w-[500px]">
          <CardWrapper className="hidden md:block md:w-full md:shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-20">
                <AspectRatio ratio={1 / 1}>
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="rounded-md object-cover"
                  />
                </AspectRatio>
              </div>
              <div className="w-[60%]">
                <h1 className="w-full truncate font-medium">{product.title}</h1>
                <p>RM{product.price?.toFixed(2)}</p>
                <p className="text-sm">@{product.user.username}</p>
              </div>
            </div>
          </CardWrapper>
          <CardWrapper header="Request Order" className="md:w-full">
            <Form {...form}>
              <form
                className="space-y-6"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="space-y-4">
                  <FormField
                    control={form.control}
                    name="buyer_phone_number"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder="e.g. 01123298822"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message (Optional)</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            disabled={isPending}
                            placeholder="I want to..."
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Meet-up Location</FormLabel>
                        <FormControl>
                          <Textarea
                            {...field}
                            disabled={isPending}
                            placeholder="e.g. Room B-222, Blok A, Kolej 3..."
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormError message={error} />
                <div className="fixed inset-x-0 bottom-0 z-20 w-full flex-none lg:static lg:w-auto">
                  <Card className="gap-4 p-4 shadow-[0_0_60px_-15px_rgba(0,0,0,0.3)] lg:border-none lg:px-0 lg:shadow-none">
                    <Agreement action="Send Your Order Request" />
                    <div className="flex flex-col items-center gap-2">
                      <Button
                        disabled={isPending}
                        type="submit"
                        className="w-full"
                      >
                        {isPending ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          'Send Your Order Request'
                        )}
                      </Button>
                      <LinkButton
                        href={`/product/${product.id}`}
                        variant="link"
                      >
                        Cancel order request
                      </LinkButton>
                    </div>
                  </Card>
                </div>
              </form>
            </Form>
          </CardWrapper>
        </div>
        <Card className="z-10 h-full w-[90%] overflow-hidden py-0 md:w-[500px] md:max-w-96">
          <CardHeader className="bg-secondary flex flex-row items-start py-6">
            <div className="grid gap-0.5">
              <CardTitle className="group flex items-center gap-2 text-lg">
                Order Details
              </CardTitle>
              <CardDescription>Date: {dateNow}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-6 text-sm">
            <div className="grid gap-3">
              <ul className="grid gap-3">
                <li className="flex items-center justify-between">
                  <span className="text-muted-foreground w-[50%]">
                    {product.title}
                  </span>
                  <span>RM{product.price?.toFixed(2)}</span>
                </li>
              </ul>
              <Separator className="my-2" />
              <ul className="grid gap-3">
                <li className="flex items-center justify-between font-semibold">
                  <span className="text-muted-foreground">Total</span>
                  <span>RM{product.price?.toFixed(2)}</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </MaxWidthWrapper>
  )
}

export default NewOrderForm
