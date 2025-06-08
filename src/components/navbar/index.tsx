import Link from 'next/link'
import MaxWidthWrapper from '../max-width-wrapper'
import { Search, X } from 'lucide-react'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import SearchBar from './search-bar'
import { PopoverClose } from '@radix-ui/react-popover'
import { ProfileToggle } from './profile-toggle'
import { ThemeToggle } from './theme-toggle'

interface NavbarProps {
  user: User
}

export default async function Navbar(props: NavbarProps) {
  return (
    <nav className="bg-card fixed top-0 z-50 w-full border border-b">
      <MaxWidthWrapper>
        <div className="flex items-center justify-between py-3">
          <div>
            <h1 className="text-2xl font-bold">
              <Link href="/">Stooket</Link>
            </h1>
          </div>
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
            {props.user ? (
              <>
                {/* <NotificationToggle /> */}
                <ProfileToggle
                  email={props.user.email}
                  name={props.user.profile.name}
                  image={props.user.profile.image}
                  username={props.user.username}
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
