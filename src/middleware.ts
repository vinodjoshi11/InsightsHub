import { type NextRequest, NextResponse } from 'next/server'
import { COOKIE_KEYS } from '@/constants/app-constants'

const PUBLIC_PATHS = new Set(['/login'])
const COOKIE_KEY = COOKIE_KEYS.authSession
const SECRET_TOKEN = process.env.NEXT_PUBLIC_AUTH_SECRET_TOKEN ?? ''

function isAuthenticated(request: NextRequest): boolean {
  const value = request.cookies.get(COOKIE_KEY)?.value
  if (!value || !SECRET_TOKEN) return false
  return decodeURIComponent(value) === SECRET_TOKEN
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isPublic = PUBLIC_PATHS.has(pathname)
  const authed = isAuthenticated(request)

  // Authenticated → away from login
  if (isPublic && authed) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  // Unauthenticated → to login
  if (!isPublic && !authed) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  // Skip Next.js internals, static files, and API routes
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)']
}
