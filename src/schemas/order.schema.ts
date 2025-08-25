import * as z from 'zod'
import { phoneValidation } from '@/lib/regex'

export const CreateOrderSchema = z.object({
  buyer_phone_number: z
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

export const CancelOrderSchema = z.object({
  reason: z.string().min(1, { message: 'Reason is required' }),
  cancelled_by: z.string(),
  id: z.string(),
})
