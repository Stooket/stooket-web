'use client'

import { Session } from '@/services/session'
import { NotificationCard } from './notification-card'
import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { STOOKET_NOTIFICATION } from '@/lib/constants'

interface NotificationListProps {
  session: Session
}

export function NotificationList({ session }: NotificationListProps) {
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
            <NotificationCard notification={notification} />
          </div>
        ))}
    </section>
  )
}
