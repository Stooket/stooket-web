'use client'

import * as z from 'zod'
import { useState, useTransition } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { LoginSchema } from '@/schemas/auth.schema'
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
import { signIn } from 'next-auth/react'
import { Loader2 } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'

function LoginForm() {
  const [error, setError] = useState<string | undefined>('')
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: z.infer<typeof LoginSchema>) => {
    startTransition(async () => {
      try {
        const result = await signIn('credentials', {
          email: values.email,
          password: values.password,
          redirect: false,
        })

        if (result?.error) {
          setError('Invalid credentials')
        } else {
          setError('')
          form.reset()
          toast.success('Login successful!')
          router.push('/')
          router.refresh()
        }
      } catch (error) {
        setError('Something went wrong')
      }
    })
  }

  return (
    <div className="mt-36 flex justify-center">
      <CardWrapper
        header="Stooket"
        headerLabel="Welcome back as always!"
        backButtonLabel="Don't have any account?"
        backButtonHref="/auth/register"
      >
        <Form {...form}>
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="user@example.com"
                        type="email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="******"
                        type="password"
                      />
                    </FormControl>
                    <FormMessage />
                    <Link
                      href={'/forgot-password'}
                      className="text-xs text-sky-500"
                    >
                      Forgot Password?
                    </Link>
                  </FormItem>
                )}
              />
            </div>
            <FormError message={error} />
            {isPending ? (
              <Button disabled className="w-full">
                <Loader2 className="h-4 w-4 animate-spin" />
              </Button>
            ) : (
              <Button disabled={isPending} type="submit" className="w-full">
                Login
              </Button>
            )}
          </form>
        </Form>
      </CardWrapper>
    </div>
  )
}

export default LoginForm
