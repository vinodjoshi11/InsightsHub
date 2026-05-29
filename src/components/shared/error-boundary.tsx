'use client'

import { Component, type ReactNode } from 'react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
  fallback?: ReactNode
  onError?: (error: Error, info: { componentStack: string }) => void
}

interface State {
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  override state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  override componentDidCatch(error: Error, info: { componentStack: string }) {
    console.error('[ErrorBoundary]', error, info)
    this.props.onError?.(error, info)
  }

  reset = () => this.setState({ error: null })

  override render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div className='flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center'>
          <p className='text-xs font-medium uppercase tracking-widest text-destructive'>
            Error
          </p>
          <p className='text-sm text-muted-foreground'>
            {this.state.error.message || 'Something went wrong'}
          </p>
          <Button
            variant='outline'
            size='sm'
            onClick={this.reset}
          >
            Try again
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
