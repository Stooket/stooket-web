'use client'

import { FcGoogle } from 'react-icons/fc'
import { ImFacebook2 } from 'react-icons/im'
// import { useSearchParams } from 'next/navigation'

import { Button } from '@/components/ui/button'

export function Social() {
  // const searchParams = useSearchParams()
  // const callbackUrl = searchParams.get('callbackUrl')

  // const onClick = (provider: 'google' | 'facebook') => {
  //   //TODO: OAuth actions
  // }

  return (
    <div className="flex w-full items-center gap-x-2">
      <Button
        size="lg"
        className="flex flex-1 gap-2"
        variant="outline"
        // onClick={() => onClick('google')}
      >
        <FcGoogle className="h-5 w-5" />
        <p>Google</p>
      </Button>
      <Button
        size="lg"
        className="flex flex-1 gap-2"
        variant="outline"
        // onClick={() => onClick('facebook')}
      >
        <ImFacebook2 className="h-5 w-5" color="#4267B2" />
        <p>Facebook</p>
      </Button>
    </div>
  )
}
