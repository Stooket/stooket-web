import { phoneValidation, usernameValidation } from '@/lib/regex'
import * as z from 'zod'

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

//account settings form schema
export const ChangeUsernameSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(usernameValidation, { message: 'Invalid username' })
    .min(5, { message: 'Minimum 5 characters required' })
    .max(15, { message: 'Username is too long' })
    .refine((s) => !s.includes(' '), "Can't have spaces in username")
    .optional(),
})
