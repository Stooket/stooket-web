'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Separator } from '../ui/separator'

export default function OrderNav() {
  const pathName = usePathname()
  const tab = pathName.split('/').slice(-1)[0]

  return (
    <div className="flex w-full grow flex-col gap-2">
      <ul className="flex flex-row gap-1">
        <li>
          <Link
            href={`/order/in-progress`}
            className={cn(
              'hover:bg-accent px-4 py-2',
              tab.match('in-progress')
                ? 'border-primary border-b-4 font-medium'
                : '',
            )}
          >
            In Progress
          </Link>
        </li>
        <li>
          <Link
            href={`/order/completed`}
            className={cn(
              'hover:bg-accent px-4 py-2',
              tab?.match('completed')
                ? 'border-primary border-b-4 font-medium'
                : '',
            )}
          >
            Completed
          </Link>
        </li>
        <li>
          <Link
            href={`/order/cancelled`}
            className={cn(
              'hover:bg-accent px-4 py-2',
              tab?.match('cancelled')
                ? 'border-primary border-b-4 font-medium'
                : '',
            )}
          >
            Cancelled
          </Link>
        </li>
      </ul>
      <Separator className="bg-primary w-full" />
    </div>
  )
}
