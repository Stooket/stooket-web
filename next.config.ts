import type { NextConfig } from 'next'
import 'dotenv/config'

const nextConfig: NextConfig = {
  experimental: {
    authInterrupts: true,
  },
  env: {
    STOOKET_API: process.env.STOOKET_API,
    STOOKET_NOTIFICATION: process.env.STOOKET_NOTIFICATION,
    JWT_SECRET: process.env.JWT_SECRET,
    STOOKET_WEB_URL: process.env.STOOKET_WEB_URL,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
