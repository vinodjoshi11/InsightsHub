import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json() as any
    const { email, password } = body

    // Normalize input
    const inputEmail = (email || '').toString().trim().toLowerCase()
    const inputPass = (password || '').toString().trim()

    // Get expectations from env
    const expectedEmail = (process.env.AUTH_LOGIN_ID || '').trim().toLowerCase()
    const expectedPass = (process.env.AUTH_LOGIN_PASS || '').trim()

    console.log('Login attempt:', { inputEmail, expectedEmail })

    if (inputEmail && expectedEmail && inputEmail === expectedEmail && inputPass === expectedPass) {
      return NextResponse.json({
        token: process.env.NEXT_PUBLIC_AUTH_SECRET_TOKEN || process.env.AUTH_SECRET_TOKEN,
        displayName: process.env.AUTH_DISPLAY_NAME || 'User',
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
