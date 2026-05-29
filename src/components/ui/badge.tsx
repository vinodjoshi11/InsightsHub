import { cn } from '@/lib/utils'

interface BadgeProps extends React.ComponentProps<'span'> {
  variant?: 'default' | 'accent' | 'muted'
}

const variants = {
  default: 'bg-secondary text-secondary-foreground border-border',
  accent: 'bg-max-teal/10 text-max-teal border-max-teal/30',
  muted: 'bg-muted text-muted-foreground border-border'
}

export function Badge({
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
