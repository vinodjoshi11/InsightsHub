import { cn } from '@/lib/utils'

// ─── Table root ───────────────────────────────────────────────────────────────

export function Table({ className, ...props }: React.ComponentProps<'table'>) {
  return (
    <div className='overflow-x-auto rounded-xl border border-border'>
      <table className={cn('w-full text-sm', className)} {...props} />
    </div>
  )
}

// ─── Head / Body / Footer ─────────────────────────────────────────────────────

export function TableHead({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead className={cn('border-b border-border bg-muted/50', className)} {...props} />
  )
}

export function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody className={cn('divide-y divide-border bg-card', className)} {...props} />
  )
}

export function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      className={cn('border-t border-border bg-muted/50 font-medium', className)}
      {...props}
    />
  )
}

// ─── Row ─────────────────────────────────────────────────────────────────────

export function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      className={cn('transition-colors hover:bg-muted/30 data-[selected=true]:bg-muted/50', className)}
      {...props}
    />
  )
}

// ─── Header cell ─────────────────────────────────────────────────────────────

export function TableHeaderCell({ className, ...props }: React.ComponentProps<'th'>) {
  return (
    <th
      className={cn('px-4 py-3 text-left font-medium text-muted-foreground', className)}
      {...props}
    />
  )
}

// ─── Data cell ───────────────────────────────────────────────────────────────

export function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  return (
    <td className={cn('px-4 py-3 text-foreground', className)} {...props} />
  )
}

// ─── Empty state ─────────────────────────────────────────────────────────────

export function TableEmpty({ message = 'No results found' }: { message?: string }) {
  return (
    <div className='flex min-h-[200px] items-center justify-center rounded-xl border border-dashed border-border'>
      <p className='text-sm text-muted-foreground'>{message}</p>
    </div>
  )
}
