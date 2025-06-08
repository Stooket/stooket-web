import * as z from 'zod'

const phoneValidation = new RegExp(
  /^(\+?6?01)[02-46-9]-*[0-9]{7}$|^(\+?6?01)[1]-*[0-9]{8}$/,
) //Malaysia phone number regex

const usernameValidation = new RegExp(
  /^(?=.{1,20}$)(?![_.])(?!.*[_.]{2})[a-zA-Z0-9._]+(?<![_.])$/,
)

//register seller form validation
export const RegisterSellerSchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneValidation, { message: 'Invalid phone number' }),
  studentCard: z
    .string()
    .min(1, { message: 'Student card picture is required' }),
})

//profile settings form schema
export const ProfileSettingsSchema = z.object({
  name: z.string().trim().min(1, {
    message: 'Name is required',
  }),
  institute: z
    .string()
    .min(1, {
      message: 'Plese choose appropriate nstitute',
    })
    .optional(),
})

//account settings form schema
export const AccountSettingsSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(usernameValidation, { message: 'Invalid username' })
    .min(5, { message: 'Minimum 5 characters required' })
    .max(15, { message: 'Username is too long' })
    .refine((s) => !s.includes(' '), "Can't have spaces in username")
    .optional(),
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneValidation, { message: 'Invalid phone number' })
    .optional(),
})

//change password settings form schema
export const ChangePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(6, {
        message: 'Minimum 6 characters required',
      })
      .optional(),
    newPassword: z
      .string()
      .min(6, {
        message: 'Minimum 6 characters required',
      })
      .optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (values) => {
      return values.newPassword === values.confirmPassword
    },
    {
      message: 'Passwords must match!',
      path: ['confirmPassword'],
    },
  )

export const BuySchema = z.object({
  phoneNumber: z
    .string()
    .trim()
    .regex(phoneValidation, { message: 'Invalid phone number' }),
  message: z
    .string()
    .max(250, { message: 'Exceeds 200 maximum characters' })
    .optional(),
  location: z
    .string()
    .max(250, { message: 'Exceeds 250 maximum characters' })
    .min(1, { message: 'Location is required' }),
})

//cancel purchase validation
export const CancelPurchaseSchema = z.object({
  reason: z.string().min(1, { message: 'Reason is required' }),
  by: z.string(),
  id: z.string(),
})
