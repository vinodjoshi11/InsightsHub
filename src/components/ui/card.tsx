import { cn } from '@/lib/utils'

interface CardProps extends React.ComponentProps<'section'> {
  title?: string
}

export function Card({ title, className, children, ...props }: CardProps) {
  return (
    <section
      className={cn(
        'rounded-xl border border-border bg-card p-5 text-card-foreground shadow-sm',
        className
      )}
      {...props}
    >
      {title ? (
        <h2 className='mb-4 text-sm font-semibold tracking-tight'>{title}</h2>
      ) : null}
      {children}
    </section>
  )
}
