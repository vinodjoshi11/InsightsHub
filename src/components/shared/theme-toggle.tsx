'use client'

import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <div className='flex rounded-full border border-border bg-card p-0.5'>
      <button
        type='button'
        aria-label='Use light theme'
        onClick={() => setTheme('light')}
        className={cn(
          'rounded-full px-3 py-1 text-xs font-medium transition-colors',
          !isDark
            ? 'bg-max-teal text-white'
            : 'text-muted-foreground hover:text-foreground'
        )}
        suppressHydrationWarning
      >
        Light
      </button>
      <button
        type='button'
        aria-label='Use dark theme'
        onClick={() => setTheme('dark')}
        className={cn(
          'rounded-full px-3 py-1 text-xs font-medium transition-colors',
          isDark
            ? 'bg-max-teal-light text-white'
            : 'text-muted-foreground hover:text-foreground'
        )}
        suppressHydrationWarning
      >
        Dark
      </button>
    </div>
  )
}
