import * as z from 'zod'

const usernameValidation = new RegExp(
  /^(?=.{1,20}$)(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$/,
)

//login user form validation
export const LoginSchema = z.object({
  email: z.string().trim().email({
    message: 'Email is required',
  }),
  password: z
    .string()
    .min(1, {
      message: 'Password is required',
    })
    .optional(),
})

//register user form validation
export const RegisterSchema = z
  .object({
    username: z
      .string()
      .toLowerCase()
      .regex(usernameValidation, { message: 'Invalid username' })
      .trim()
      .min(5, { message: 'Minimum 5 characters required' })
      .max(15, { message: 'Username is too long' })
      .refine((s) => !s.includes(' '), "Can't have spaces in username")
      .optional(),
    email: z
      .string()
      .trim()
      .email({
        message: 'Email is required',
      })
      .optional(),
    password: z
      .string()
      .min(6, {
        message: 'Minimum 6 characters required',
      })
      .optional(),
    confirmPassword: z.string().optional(),
    name: z
      .string()
      .trim()
      .min(1, {
        message: 'Name is required',
      })
      .optional(),
    institute: z
      .string()
      .min(1, {
        message: 'Plese choose appropriate institute',
      })
      .optional(),
  })
  .refine(
    (values) => {
      return values.password === values.confirmPassword
    },
    {
      message: 'Passwords must match!',
      path: ['confirmPassword'],
    },
  )
