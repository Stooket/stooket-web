import {
  LayoutDashboard,
  PlusSquare,
  Settings,
  ShoppingBag,
  User2,
} from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import Link from 'next/link'
import { Logout } from '@/components/forms/auth/logout'

interface ProfileToggleProps {
  email: string
  name: string
  username: string
  image: string
}

export async function ProfileToggle(props: ProfileToggleProps) {
  return (
    <Popover>
      <PopoverTrigger>
        <Avatar className="size-8 rounded-sm">
          <AvatarImage
            src={props.image}
            alt="Profile"
            className="object-cover"
          />
          <AvatarFallback className="bg-secondary size-8 rounded-sm">
            IMG
          </AvatarFallback>
        </Avatar>
      </PopoverTrigger>

      <PopoverContent className="w-auto max-w-64 min-w-56" align="center">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 rounded-md p-2">
            <Avatar className="size-10 rounded-sm">
              <AvatarImage
                src={props.image}
                alt="Profile"
                className="object-cover"
              />
              <AvatarFallback className="bg-secondary size-8 rounded-sm">
                IMG
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-1">
              <div className="truncate leading-none font-medium">
                {props.name}
              </div>
              <p className="text-sm">@{props.username}</p>
            </div>
          </div>

          <Separator />

          <div className="flex flex-col">
            <Link
              href={`/${props.username}`}
              className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
            >
              <User2 />
              <p className="text-sm leading-none">Profile</p>
            </Link>
            <Link
              href="/purchases"
              className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
            >
              <ShoppingBag />
              <p className="text-sm leading-none">My Purhases</p>
            </Link>
            <Link
              href="/seller-dashboard"
              className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
            >
              <LayoutDashboard />
              <p className="text-sm leading-none">Seller Dashboard</p>
            </Link>
            <Link
              href="/sell"
              className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
            >
              <PlusSquare />
              <p className="text-sm leading-none">Sell Product</p>
            </Link>
          </div>
          <Separator />
          <Link
            href="/settings/profile"
            className="hover:bg-primary-foreground flex cursor-pointer items-center justify-start gap-2 rounded-md p-2"
          >
            <Settings />
            <p className="text-sm leading-none">Settings</p>
          </Link>
          <Separator />
          <Logout />
        </div>
      </PopoverContent>
    </Popover>
  )
}
