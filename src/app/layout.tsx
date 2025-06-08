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
import { getUserById } from '@/services/user'
import { ThemeProvider } from '@/components/theme-provider'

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
  const user = await getUserById(session?.user.id!)

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <main className="relative flex min-h-screen flex-col">
            <Navbar user={user!} />
            <div className="mt-20 flex-1 flex-grow">{children}</div>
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
        </ThemeProvider>
      </body>
    </html>
  )
}
