'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { siteConfig } from '@/config/site'
import { maxGroupTheme } from '@/config/theme'
import { defaultAuthCredentials } from '@/config/auth'
import { useAuth } from '@/context/auth/auth-context'
import { loginRequest } from '@/lib/client/auth.client'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function LoginForm() {
  const router = useRouter()
  const { login } = useAuth()

  const [email, setEmail] = useState(defaultAuthCredentials.authLoginId)
  const [password, setPassword] = useState(defaultAuthCredentials.authLoginPass)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (!email.trim()) {
      setError('Enter your email')
      return
    }

    setLoading(true)
    try {
      const res = await loginRequest({ email, password })
      // Store token in cookie + sessionStorage, middleware validates on next request
      login(res.userId, res.token)
      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-background px-4'>
      <div className='w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-lg'>
        <div className='mb-8 text-center'>
          <span
            className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white'
            style={{ backgroundColor: maxGroupTheme.teal }}
          >
            M
          </span>
          <h1 className='text-2xl font-semibold text-foreground'>
            Sign in to {siteConfig.name}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <Label htmlFor='email'>Email ID</Label>
            <Input
              id='email'
              type='email'
              name='email'
              autoComplete='username'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              placeholder='Enter your email'
            />
          </div>

          <div>
            <Label htmlFor='password'>Password</Label>
            <Input
              id='password'
              type='password'
              name='password'
              autoComplete='current-password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              placeholder='Enter password'
            />
          </div>

          {error && (
            <p className='text-sm text-destructive' role='alert'>{error}</p>
          )}

          <Button
            type='submit'
            isLoading={loading}
            className='w-full'
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  )
}
