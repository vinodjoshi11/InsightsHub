import { cn } from '@/lib/utils'

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {}

export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <input
      type='checkbox'
      className={cn(
        'h-4 w-4 rounded border-border text-max-teal focus:ring-max-teal cursor-pointer',
        className
      )}
      {...props}
    />
  )
}
