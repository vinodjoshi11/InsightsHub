import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full rounded-lg border border-border bg-background px-3 py-2 text-sm transition-all',
        'outline-none ring-max-teal focus:ring-2 disabled:opacity-60',
        className
      )}
      {...props}
    />
  )
}
