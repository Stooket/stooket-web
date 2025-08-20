'use client'

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Header } from '@/components/forms/form-header'
import { BackButton } from '@/components/forms/form-back-button'
import { cn } from '@/lib/utils'
import { Social } from './auth/social'

interface CardWrapperProps {
  children: React.ReactNode
  header?: string
  headerLabel?: string
  hasBackButton?: boolean
  backButtonLabel?: string | undefined
  backButtonHref?: string | undefined
  showSocial?: boolean
  className?: string
}

export const CardWrapper = ({
  children,
  header,
  headerLabel,
  hasBackButton = false,
  backButtonLabel,
  backButtonHref,
  className,
  showSocial,
}: CardWrapperProps) => {
  if (backButtonLabel) hasBackButton = true

  return (
    <Card
      className={cn(
        'md:dark:border-secondary w-full border-none shadow-none md:w-[400px] md:shadow-xl md:dark:border-solid',
        className,
      )}
    >
      <CardHeader className={!header ? 'hidden' : ''}>
        <Header label={headerLabel} header={header} />
      </CardHeader>
      <CardContent>{children}</CardContent>
      {showSocial && (
        <CardFooter>
          <Social />
        </CardFooter>
      )}
      {hasBackButton ? (
        <CardFooter>
          <BackButton label={backButtonLabel!} href={backButtonHref!} />
        </CardFooter>
      ) : null}
    </Card>
  )
}
