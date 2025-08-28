import 'dotenv/config'

export const STOOKET_API = process.env.STOOKET_API
export const STOOKET_NOTIFICATION =
  process.env.STOOKET_NOTIFICATION ?? 'http://localhost:80'

export const JWT_SECRET = process.env.JWT_SECRET
export const STOOKET_WEB_URL = process.env.STOOKET_WEB_URL
