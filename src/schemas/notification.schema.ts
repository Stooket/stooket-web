import { z } from 'zod'

export const CreateNotificationSchema = z.object({
  receiver: z.string(),
  context: z.string(),
  content: z.object({
    title: z.string(),
    message: z.string(),
    link: z.string(),
  }),
})
