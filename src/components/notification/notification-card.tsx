import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { AspectRatio } from '../ui/aspect-ratio'

interface NotificationCardProps {
  notification: StooketNotification
  className?: string
  onClick?: () => void
}

export function NotificationCard({
  notification,
  className,
  onClick,
}: NotificationCardProps) {
  return (
    <Link
      href={`${notification.content?.link}`}
      onClick={onClick}
      className={cn(
        'bg-card flex w-full items-start justify-between gap-2 rounded-md p-2 hover:border md:gap-3 md:px-2',
        notification.status !== 'read' && 'bg-blue-300/20',
        className,
      )}
    >
      <div className="w-12">
        <AspectRatio ratio={1 / 1} className="size-full">
          <Image
            src={notification.content.image! || '/notification-default.png'}
            alt={notification.content.title! || 'notification_image'}
            fill
            className="size-full rounded-md object-cover"
          />
        </AspectRatio>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div>
          <h4 className="text-sm font-bold">{notification.content?.title}</h4>
          <p className="text-sm">{notification.content?.message}</p>
        </div>
        <p className="text-muted-foreground line-clamp-2 text-xs">
          {new Date(notification.created_at).toLocaleString('en-UK', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </p>
      </div>
    </Link>
  )
}
