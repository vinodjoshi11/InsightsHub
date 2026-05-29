'use client'

import { useEffect } from 'react'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('[App Error]', error)
  }, [error])

  return (
    <div className='flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-4 text-center'>
      <p className='text-xs font-medium uppercase tracking-widest text-destructive'>Error</p>
      <h1 className='text-3xl font-semibold tracking-tight text-foreground'>Something went wrong</h1>
      <p className='max-w-sm text-sm text-muted-foreground'>
        {error.message || 'An unexpected error occurred. Please try again.'}
      </p>
      <button
        type='button'
        onClick={reset}
        className='mt-2 rounded-lg bg-max-teal px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90'
      >
        Try again
      </button>
    </div>
  )
}
