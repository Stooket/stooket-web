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
import { io } from 'socket.io-client'
import { Session } from '@/services/session'
import { useEffect, useState } from 'react'
import { STOOKET_NOTIFICATION } from '@/lib/constants'
import { NotificationCard } from '../notification/notification-card'

interface NotificationToggleProps {
  orders?: Order[]
  session: Session
}

export function NotificationToggle({ session }: NotificationToggleProps) {
  const [notifications, setNotifications] = useState<StooketNotification[]>([])
  const statusPriority = {
    sent: 1,
    pending: 2,
    read: 3,
  }

  useEffect(() => {
    if (!session?.accessToken) return

    const url = STOOKET_NOTIFICATION
    const socket = io(url, {
      auth: {
        Authorization: session.accessToken,
      },
    })

    setNotifications([])

    socket.on('notification', (notification: StooketNotification) => {
      setNotifications((prevItems) => [notification, ...prevItems])
    })

    // Handle initial sync of unread notifications (prevents duplicates on server restart)
    socket.on('notifications_sync', (notifications: StooketNotification[]) => {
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
          <SheetTitle>Notifications ({notifications.length})</SheetTitle>
        </SheetHeader>
        <section className="flex flex-col gap-1">
          {notifications
            .sort((a, b) => {
              if (statusPriority[a.status] < statusPriority[b.status]) {
                return -1
              } else if (statusPriority[a.status] > statusPriority[b.status]) {
                return 1
              } else {
                return 0
              }
            })
            .map((notification) => (
              <div className="flex flex-row" key={notification.id}>
                <SheetClose asChild>
                  <NotificationCard notification={notification} />
                </SheetClose>
              </div>
            ))}
        </section>
      </SheetContent>
    </Sheet>
  )
}
