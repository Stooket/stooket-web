// 'use server'

// import { STOOKET_NOTIFICATION } from '@/lib/constants'
// import { CreateNotificationSchema } from '@/schemas/notification.schema'
// import { io } from 'socket.io-client'
// import { z } from 'zod'

// export async function connectToNotification() {
//   const url = new URL(`${STOOKET_NOTIFICATION}`)
//   const socket = await io(url)
//   return socket
// }

// export async function createNotification(
//   values: z.infer<typeof CreateNotificationSchema>,
// ) {
//   const validatedFields = CreateNotificationSchema.safeParse(values)

//   if (!validatedFields.success) {
//     return {
//       error: validatedFields.error.message,
//     }
//   }

//   const socket = await connectToNotification()

//   socket.emit('createNotification', validatedFields.data)
// }
