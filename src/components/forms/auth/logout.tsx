'use client'

import { signOut } from 'next-auth/react'
import { LogOut } from 'lucide-react'

export function Logout() {
  return (
    <div
      className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
      onClick={() => {
        signOut({ callbackUrl: '/' })
      }}
    >
      <LogOut />
      <p className="text-sm leading-none">Logout</p>
    </div>
  )
}
