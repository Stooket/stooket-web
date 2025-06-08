'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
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
import { FormError } from '@/components/forms/form-error'
import { FormSuccess } from '@/components/forms/form-success'
import { useRouter } from 'next/navigation'
import { Loader2, X } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { productCategories } from '@/lib/product-categories'
import { NewProductSchema } from '@/schemas/product.schema'
import { createProduct } from '@/services/product'

export default function NewProductForm() {
  const [error, setError] = useState<string | undefined>('')
  const [success, setSuccess] = useState<string | undefined>('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<z.infer<typeof NewProductSchema>>({
    resolver: zodResolver(NewProductSchema),
    defaultValues: {
      title: '',
      category: '',
      description: '',
      price: 0,
      thumbnail: '',
    },
    mode: 'onChange',
  })

  // Add form state logging
  console.log('Form state:', {
    isDirty: form.formState.isDirty,
    isSubmitting: form.formState.isSubmitting,
    errors: form.formState.errors,
    values: form.getValues(),
  })

  const onSubmit = async (values: z.infer<typeof NewProductSchema>) => {
    console.log('Form submitted with values:', values)
    setError('')
    setSuccess('')

    startTransition(async () => {
      try {
        console.log('Starting product creation...')
        const data = await createProduct(values)
        console.log('Product creation response:', data)

        if (data?.error) {
          setError(data.error)
          return
        }

        if (data?.success) {
          setSuccess(data.success)
          form.reset()
          router.push(`/product/${data.id}`)
        }
      } catch (error) {
        console.error('Error creating product:', error)
        setError('Something went wrong')
      }
    })
  }

  return (
    <div className="mt-24 flex justify-center md:mt-36">
      <CardWrapper
        header="What are you selling today?"
        className="md:w-[650px]"
      >
        <Form {...form}>
          <form
            className="space-y-6"
            onSubmit={(e) => {
              console.log('Form submit event triggered')
              form.handleSubmit(onSubmit)(e)
            }}
          >
            <div className="space-y-4">
              <FormField
                name="title"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Title</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="Name your product"
                        onChange={(e) => {
                          console.log('Title changed:', e.target.value)
                          field.onChange(e)
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {productCategories.map((category) => (
                            <SelectItem
                              key={category.id}
                              value={category.title}
                            >
                              {category.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <div className="flex items-center">
                      <p className="bg-secondary rounded-l-md p-2">RM</p>
                      <FormControl>
                        <Input
                          className="rounded-l-none"
                          {...field}
                          disabled={isPending}
                          placeholder="0.00"
                          type="number"
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        disabled={isPending}
                        placeholder="This product is..."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="thumbnail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Thumbnail Image URL</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="Enter thumbnail image URL"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormError message={error} />
            <FormSuccess message={success} />
            {isPending ? (
              <Button disabled className="w-full">
                <Loader2 className="h-4 w-4 animate-spin" />
              </Button>
            ) : (
              <Button
                disabled={isPending}
                type="submit"
                className="w-full"
                onClick={() => console.log('Submit button clicked')}
              >
                Submit
              </Button>
            )}
          </form>
        </Form>
      </CardWrapper>
    </div>
  )
}
