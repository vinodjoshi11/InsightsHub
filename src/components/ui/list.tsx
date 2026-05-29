import { cn } from '@/lib/utils'

interface ListProps extends React.HTMLAttributes<HTMLUListElement> {}

export function List({ className, ...props }: ListProps) {
  return (
    <ul
      role='listbox'
      className={cn('max-h-52 overflow-y-auto py-1', className)}
      {...props}
    />
  )
}

interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  active?: boolean
}

export function ListItem({ className, active, ...props }: ListItemProps) {
  return (
    <li
      role='option'
      aria-selected={active}
      className={cn(
        'cursor-pointer px-3 py-2 text-sm transition-all hover:bg-muted',
        active && 'bg-max-teal/10 font-medium text-max-teal',
        className
      )}
      {...props}
    />
  )
}
