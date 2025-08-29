'use client'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Bell, Dot } from 'lucide-react'
import { AspectRatio } from '../ui/aspect-ratio'
import Image from 'next/image'
import Link from 'next/link'
import { io } from 'socket.io-client'
import { Session } from '@/services/session'
import { useEffect, useState } from 'react'
import { STOOKET_NOTIFICATION } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface NotificationToggleProps {
  orders?: Order[]
  session: Session
}

type NotificationPayload = {
  id?: string | number
} & StooketNotification

export function NotificationToggle({ session }: NotificationToggleProps) {
  const [notifications, setNotifications] = useState<StooketNotification[]>([])

  useEffect(() => {
    if (!session?.accessToken) return

    const url = STOOKET_NOTIFICATION
    const socket = io(url, {
      auth: {
        Authorization: session.accessToken,
      },
    })

    setNotifications([])

    socket.on('notification', (notification: NotificationPayload) => {
      setNotifications((prevItems) => [notification, ...prevItems])
    })

    // Handle initial sync of unread notifications (prevents duplicates on server restart)
    socket.on('notifications_sync', (notifications: NotificationPayload[]) => {
      setNotifications((prevItems) => {
        const existingIds = new Set(prevItems.map((item) => item.id))
        const newNotifications = notifications.filter(
          (notification) => !existingIds.has(notification.id),
        )
        return [...newNotifications, ...prevItems]
      })
    })

    socket.emit('requestNotifications')

    // Cleanup function to disconnect socket when component unmounts or session changes
    return () => {
      socket.disconnect()
    }
  }, [session?.accessToken])

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="size-5" />
          {notifications.length > 0 && (
            <Dot className="absolute -top-2 -right-1 size-10 text-red-600" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full p-3 md:max-w-[520px]">
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
        </SheetHeader>
        <section className="flex flex-col gap-1">
          {notifications.map((notification) => (
            <div className="flex flex-row" key={notification.id}>
              <SheetClose asChild>
                <Link
                  href={`${notification.content?.link}`}
                  className={cn(
                    'hover:bg-accent flex w-full items-start justify-between gap-2 rounded-md px-1 py-4 md:gap-3 md:px-2',
                    notification.status !== 'read' && 'bg-blue-50',
                  )}
                >
                  <div className="w-12">
                    <AspectRatio ratio={1 / 1} className="size-full">
                      <Image
                        src={
                          notification.content.image! ||
                          '/notification-default.png'
                        }
                        alt={
                          notification.content.title! || 'notification_image'
                        }
                        fill
                        className="size-full rounded-md object-cover"
                      />
                    </AspectRatio>
                  </div>

                  <div className="flex flex-1 flex-col gap-2">
                    <div>
                      <h4 className="text-sm font-bold">
                        {notification.content?.title}
                      </h4>
                      <p className="text-sm">{notification.content?.message}</p>
                    </div>
                    <p className="text-muted-foreground line-clamp-2 text-xs">
                      {new Date(notification.created_at).toLocaleString(
                        'en-UK',
                        {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit',
                          hour12: true,
                        },
                      )}
                    </p>
                  </div>
                </Link>
              </SheetClose>
            </div>
          ))}
        </section>
      </SheetContent>
    </Sheet>
  )
}
