import { cn } from '@/lib/utils'
import { AlertTriangleIcon } from 'lucide-react'
import Link from 'next/link'

interface AgreementProps {
  className?: string
  action?: string
}

export const Agreement = ({
  className,
  action = 'Proceed Action',
}: AgreementProps) => {
  return (
    <p
      className={cn(
        'text-muted-foreground text-center text-sm lg:text-left',
        className,
      )}
    >
      By &apos;{action}&apos;, you accept the
      <Link href={'/'} className="text-blue-400">
        {' '}
        Terms & Conditions{' '}
      </Link>{' '}
      and
      <Link href={'/'} className="text-blue-400">
        {' '}
        Privacy Policy{' '}
      </Link>
      of Stooket
    </p>
  )
}
