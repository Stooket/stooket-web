import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/navbar'
import { Toaster } from 'sonner'
import {
  AlertOctagonIcon,
  AlertTriangleIcon,
  CheckCircle2,
  InfoIcon,
} from 'lucide-react'
import { getSession } from '@/services/session'
import { STOOKET_API } from '@/lib/constants'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Stooket',
  description:
    "'Stooket is the best and only student marketplace in Malaysia! It helps student to sell and buy either new or used stuff in their institute.'",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session = await getSession()
  const user = await fetch(`${STOOKET_API}/users/${session?.user.id}`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
  }).then((res) => res.json())

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="relative flex min-h-screen flex-col">
          <Navbar email={user?.email!} username={user?.username!} />
          <div className="flex-1 flex-grow">{children}</div>
        </main>
        <Toaster
          richColors
          position="top-center"
          visibleToasts={1}
          closeButton={true}
          icons={{
            success: <CheckCircle2 />,
            info: <InfoIcon />,
            warning: <AlertOctagonIcon />,
            error: <AlertTriangleIcon />,
          }}
        />
      </body>
    </html>
  )
}
