import { AspectRatio } from '@/components/ui/aspect-ratio'
import { GraduationCap } from 'lucide-react'
import Image from 'next/image'
import { Separator } from '../ui/separator'
import { cn } from '@/lib/utils'
import { Button } from '../ui/button'
import Link from 'next/link'
import { Session } from '@/services/session'

interface ProfileCardProps {
  user: User
  session: Session | null
  className?: string
}

export function ProfileCard({ session, user, className }: ProfileCardProps) {
  // const currentDate = new Date()
  // const userRegisterDate = new Date(user.created_at)
  // const difference_inTime = currentDate.getTime() - userRegisterDate?.getTime()!
  // const difference_inDay = Math.round(difference_inTime / (1000 * 3600 * 24))

  return (
    <div
      className={cn(
        'dark:lg:border-secondary flex h-fit w-full min-w-80 flex-col space-y-4 rounded-lg p-2 md:shadow-md lg:max-w-min lg:space-y-6 lg:p-6 dark:lg:border dark:lg:border-solid',
        className,
      )}
    >
      <div className="flex flex-row flex-wrap items-center gap-4">
        <div className="size-28 md:size-40 lg:size-full lg:h-fit">
          <AspectRatio ratio={1 / 1}>
            <Image
              src={user.profile.image || '/profile.jpg'}
              alt={user.username!}
              fill
              className="rounded-md object-cover"
            />
          </AspectRatio>
        </div>
        <div className="w-fit space-y-2">
          <div>
            <div className="text-2xl font-bold">{user.profile.name}</div>
            <p className="text-xl">@{user.username}</p>
          </div>
        </div>
      </div>
      {session?.user.id.match(user.id!) ? (
        <>
          <div className="space-y-2">
            <Link href="/settings/profile">
              <Button variant="outline" className="w-full">
                Edit Profile
              </Button>
            </Link>
          </div>
        </>
      ) : null}
      <Separator />
      <div>
        <div className="flex items-center gap-1">
          <GraduationCap strokeWidth={1} size={16} />
          <p className="text-sm">Institute:</p>
        </div>
        <div>{user.profile.institute?.name}</div>
      </div>
    </div>
  )
}
