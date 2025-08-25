'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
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
import { Loader2 } from 'lucide-react'
import { changeUsername } from '@/services/setting'
import { ChangeUsernameSchema } from '@/schemas/setting.schema'
import { toast } from 'sonner'

interface AccountSettingsProps {
  user: User
  className?: string
}

export default function ChangeUsernameForm({
  user,
  className,
}: AccountSettingsProps) {
  const [error, setError] = useState<string | undefined>('')
  const [isPending, startTransition] = useTransition()
  // const router = useRouter()

  const form = useForm<z.infer<typeof ChangeUsernameSchema>>({
    resolver: zodResolver(ChangeUsernameSchema),
    defaultValues: {
      username: user.username,
    },
  })

  const onSubmit = (values: z.infer<typeof ChangeUsernameSchema>) => {
    startTransition(() => {
      changeUsername(values)
        .then((data) => {
          if (data?.error) {
            setError(data.error)
          }
          if (data?.success) {
            setError('')
            form.reset()
            toast.success(data.success)
            location.reload()
          }
        })
        .catch(() => setError('Something went wrong'))
    })
  }

  return (
    <div className={className}>
      <CardWrapper className="md:w-full md:shadow-md" header="Account">
        <Form {...form}>
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <FormField
                name="username"
                control={form.control}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Username</FormLabel>
                    <FormControl>
                      <Input {...field} disabled={isPending} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormError message={error} />
            <div className="flex w-full justify-end">
              {isPending ? (
                <Button disabled>
                  <Loader2 className="h-4 w-4 animate-spin" />
                </Button>
              ) : (
                <Button
                  disabled={isPending || !form.formState.dirtyFields.username}
                  type="submit"
                >
                  Edit Account
                </Button>
              )}
            </div>
          </form>
        </Form>
      </CardWrapper>
    </div>
  )
}
