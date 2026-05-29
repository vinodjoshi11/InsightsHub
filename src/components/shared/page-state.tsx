import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/shared/skeleton'

export function PageLoading({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className='space-y-4'>
      <div className='grid gap-4 sm:grid-cols-4'>
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className='h-28 rounded-xl' />
        ))}
      </div>
      <div className='grid gap-4 lg:grid-cols-2'>
        <Skeleton className='h-56 rounded-xl' />
        <Skeleton className='h-56 rounded-xl' />
      </div>
      <span className='sr-only'>{label}</span>
    </div>
  )
}

export function PageError({
  message,
  onRetry
}: {
  message: string
  onRetry?: () => void
}) {
  return (
    <div
      className={cn(
        'flex min-h-[240px] flex-col items-center justify-center gap-3 rounded-xl',
        'border border-destructive/30 bg-destructive/5 p-6 text-center'
      )}
    >
      <p className='text-sm text-destructive'>{message}</p>
      {onRetry ? (
        <button
          type='button'
          onClick={onRetry}
          className='rounded-lg border border-border bg-background px-3 py-1.5 text-sm hover:bg-muted'
        >
          Retry
        </button>
      ) : null}
    </div>
  )
}
