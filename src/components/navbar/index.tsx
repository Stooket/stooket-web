import Link from 'next/link'
import MaxWidthWrapper from '../max-width-wrapper'
import { MessageSquare, Search, X } from 'lucide-react'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import SearchBar from './search-bar'
import { PopoverClose } from '@radix-ui/react-popover'
import { ProfileToggle } from './profile-toggle'
import { ThemeToggle } from './theme-toggle'
import { getUserById } from '@/services/user'
import type { Session } from '@/services/session'
import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
import { NotificationToggle } from './notification-toggle'

interface NavbarProps {
  session: Session | null
}
const inter = Inter({ subsets: ['latin'] })
export default async function Navbar({ session }: NavbarProps) {
  const user = session?.user?.id ? await getUserById(session.user.id) : null
  return (
    <nav className="bg-card fixed top-0 z-50 w-full border-b">
      <MaxWidthWrapper>
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="relative">
            <p className="absolute -top-2 right-0 font-mono text-xs">BETA</p>
            <h1 className={cn(inter.className, 'text-2xl font-extrabold')}>
              Stooket
            </h1>
          </Link>
          <SearchBar className="hidden lg:inline-flex" />
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button size="icon" variant="ghost" className="lg:hidden">
                  <Search className="size-5" />
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="z-[100] w-screen"
                side="top"
                sideOffset={-50}
              >
                <div className="flex w-full items-center justify-center gap-2">
                  <SearchBar className="w-full" inputClassName="flex-1" />
                  <PopoverClose>
                    <Button variant="ghost" size="icon">
                      <X />
                    </Button>
                  </PopoverClose>
                </div>
              </PopoverContent>
            </Popover>
            <ThemeToggle />
            {user ? (
              <>
                <Button variant="ghost" size="icon">
                  <MessageSquare className="size-5" />
                </Button>
                <NotificationToggle session={session!} />
                <ProfileToggle
                  email={user.email}
                  name={user.profile.name}
                  image={user.profile.image || '/profile.jpg'}
                  username={user.username}
                />
                <Link href="/product/sell" className="hidden md:inline">
                  <Button
                    className="ml-2 font-medium"
                    variant="default"
                    size="sm"
                  >
                    Sell Product
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button className="font-medium" variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button
                    className="col hidden font-medium md:inline-flex"
                    variant="ghost"
                    size="sm"
                  >
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </MaxWidthWrapper>
    </nav>
  )
}
