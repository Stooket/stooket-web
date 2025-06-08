'use client'

import { deleteSession } from '@/services/session'
import { LogOut } from 'lucide-react'

export function Logout() {
  return (
    <div
      className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
      onClick={() => {
        deleteSession()
      }}
    >
      <LogOut />
      <p className="text-sm leading-none">Logout</p>
    </div>
  )
}
