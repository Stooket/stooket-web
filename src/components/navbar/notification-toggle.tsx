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
import { io, type Socket } from 'socket.io-client'
import { useSession } from 'next-auth/react'
import { useEffect, useRef, useState } from 'react'
import { STOOKET_NOTIFICATION } from '@/lib/constants'
import { NotificationCard } from '../notification/notification-card'
import { Session } from 'next-auth'

interface NotificationToggleProps {
  orders?: Order[]
  session: Session | null
}

export function NotificationToggle({
  orders,
  session,
}: NotificationToggleProps) {
  const [notifications, setNotifications] = useState<StooketNotification[]>([])
  const socketRef = useRef<Socket | null>(null)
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

    // Clear existing notifications on new connection to prevent duplicates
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

    // Handle single notification update from server
    socket.on('notification_updated', (updated: StooketNotification) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === updated.id ? updated : n)),
      )
    })

    // Handle bulk notifications update from server
    socket.on('notifications_updated', (updatedList: StooketNotification[]) => {
      const updatedMap = new Map(updatedList.map((n) => [n.id, n]))
      setNotifications((prev) => prev.map((n) => updatedMap.get(n.id) ?? n))
    })

    socket.emit('requestNotifications')

    socketRef.current = socket

    // Cleanup function to disconnect socket when component unmounts or session changes
    return () => {
      // remove listeners first to avoid leak/duplicates
      socket.off('notification')
      socket.off('notifications_sync')
      socket.off('notification_updated')
      socket.off('notifications_updated')
      socket.disconnect()
      socketRef.current = null
    }
  }, [session?.accessToken])

  const markOneAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, status: 'read' } : n)),
    )
    socketRef.current?.emit('markNotificationRead', id)
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, status: 'read' })))
    socketRef.current?.emit('markAllNotificationsRead')
  }

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="size-5" />
          {notifications.filter((i) => {
            return i.status !== 'read'
          }).length > 0 && (
            <Dot className="absolute -top-2.5 -right-1.5 size-10 text-red-600" />
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full p-3 md:max-w-[520px]">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Notifications ({notifications.length})</SheetTitle>
            {notifications.filter((i) => {
              return i.status !== 'read'
            }).length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="underline"
                onClick={markAllAsRead}
              >
                Mark all as read
              </Button>
            )}
          </div>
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
                  <NotificationCard
                    notification={notification}
                    onClick={() => markOneAsRead(notification.id as string)}
                  />
                </SheetClose>
              </div>
            ))}
        </section>
      </SheetContent>
    </Sheet>
  )
}
