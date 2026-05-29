import { cn } from '@/lib/utils'

export function Skeleton({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div className={cn('animate-pulse rounded-md bg-muted', className)} style={style} />
  )
}

// ─── Page-level skeletons ─────────────────────────────────────────────────────

export function PageSkeleton() {
  return (
    <div className='space-y-6 p-4 sm:p-6 lg:p-8'>
      <div className='space-y-2'>
        <Skeleton className='h-3 w-24' />
        <Skeleton className='h-8 w-48' />
        <Skeleton className='h-4 w-72' />
      </div>
      <div className='grid gap-4 sm:grid-cols-4'>
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className='h-28 rounded-xl' />
        ))}
      </div>
      <div className='grid gap-4 lg:grid-cols-2'>
        <Skeleton className='h-64 rounded-xl' />
        <Skeleton className='h-64 rounded-xl' />
      </div>
    </div>
  )
}

// ─── Table skeleton ───────────────────────────────────────────────────────────

export function TableSkeleton({ rows = 8, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className='overflow-hidden rounded-xl border border-border'>
      {/* toolbar */}
      <div className='flex items-center gap-3 border-b border-border bg-muted/30 px-4 py-3'>
        <Skeleton className='h-9 flex-1 max-w-xs' />
        <Skeleton className='h-9 w-32' />
      </div>
      {/* header */}
      <div className='flex gap-4 border-b border-border bg-muted/50 px-4 py-3'>
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className='h-4 flex-1' />
        ))}
      </div>
      {/* rows */}
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className='flex gap-4 border-b border-border px-4 py-3 last:border-0'>
          {Array.from({ length: cols }).map((_, j) => (
            <Skeleton key={j} className='h-4 flex-1' style={{ opacity: 1 - i * 0.07 }} />
          ))}
        </div>
      ))}
    </div>
  )
}

// ─── App shell skeleton (sidebar + content) ───────────────────────────────────

export function AppShellSkeleton() {
  return (
    <div className='flex min-h-screen'>
      {/* sidebar */}
      <div className='flex w-64 shrink-0 flex-col gap-3 bg-[#005151] p-4'>
        <Skeleton className='h-8 w-32 bg-white/20' />
        <div className='mt-4 space-y-2'>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className='h-9 rounded-lg bg-white/10' />
          ))}
        </div>
      </div>
      {/* main */}
      <div className='flex flex-1 flex-col'>
        <Skeleton className='h-14 rounded-none border-b border-border' />
        <PageSkeleton />
      </div>
    </div>
  )
}
