import { NextResponse } from 'next/server'

// Simple hardcoded fallback matching .env.local defaults
const VALID_EMAIL = 'vinod@maxgroup.com'
const VALID_PASS = 'maxgroup@1234'
const SECRET_TOKEN = 'mg-secret-token-dev-2024'

export async function POST(request: Request) {
  try {
    const body = await request.json() as any
    const { email, password } = body

    // Normalize input
    const inputEmail = (email || '').toString().trim().toLowerCase()
    const inputPass = (password || '').toString().trim()

    // Get expectations from env OR use hardcoded fallback
    const expectedEmail = (process.env.AUTH_LOGIN_ID || VALID_EMAIL).trim().toLowerCase()
    const expectedPass = (process.env.AUTH_LOGIN_PASS || VALID_PASS).trim()

    console.log('Login attempt:', { inputEmail, expectedEmail })

    if (inputEmail === expectedEmail && inputPass === expectedPass) {
      return NextResponse.json({
        token: process.env.NEXT_PUBLIC_AUTH_SECRET_TOKEN || SECRET_TOKEN,
        displayName: process.env.AUTH_DISPLAY_NAME || 'Vinod Kumar',
        userId: inputEmail
      })
    }

    return NextResponse.json(
      { error: 'Invalid email or password' },
      { status: 401 }
    )
  } catch (err) {
    console.error('Login API Error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
