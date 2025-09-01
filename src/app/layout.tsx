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
import { ThemeProvider } from '@/components/theme-provider'
import { Footer } from '@/components/footer'
import { SessionProvider } from '@/components/providers/session-provider'
import { getSession } from '@/lib/auth'
import { Session } from 'next-auth'
import React from 'react'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://stooket.com'),
  title: { default: 'Stooket | Student Marketplace', template: '%s - Stooket' },
  description:
    'Stooket is the best and only student marketplace in Malaysia! It helps student to sell and buy either new or used stuff in their institute.',
  openGraph: {
    images: 'https://www.stooket.com/opengraph-image.png',
  },
  twitter: {
    card: 'summary_large_image',
    images: 'https://www.stooket.com/opengraph-image.png',
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const session: Session | null = await getSession()
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <main className="relative flex min-h-screen flex-col">
            <Navbar session={session} />
            <div className="flex-1 flex-grow">{children}</div>
            <Footer />
          </main>
          <Toaster
            richColors
            position="bottom-right"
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
