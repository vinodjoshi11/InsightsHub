import { cn } from '@/lib/utils'
import type { NavIconKey } from '@/constants/app-constants'

const iconClass = 'h-5 w-5 shrink-0'

export function NavIcon({
  name,
  className
}: {
  name: NavIconKey
  className?: string
}) {
  const combined = cn(iconClass, className)

  if (name === 'dashboard') {
    return (
      <svg className={combined} viewBox='0 0 24 24' fill='none' aria-hidden>
        <rect x='3' y='3' width='8' height='8' rx='1.5' stroke='currentColor' strokeWidth='1.5' />
        <rect x='13' y='3' width='8' height='5' rx='1.5' stroke='currentColor' strokeWidth='1.5' />
        <rect x='13' y='10' width='8' height='11' rx='1.5' stroke='currentColor' strokeWidth='1.5' />
        <rect x='3' y='13' width='8' height='8' rx='1.5' stroke='currentColor' strokeWidth='1.5' />
      </svg>
    )
  }

  if (name === 'customers') {
    return (
      <svg className={combined} viewBox='0 0 24 24' fill='none' aria-hidden>
        <circle cx='9' cy='7' r='3' stroke='currentColor' strokeWidth='1.5' />
        <path d='M3 19c0-3 2.7-5 6-5s6 2 6 5' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
        <circle cx='17' cy='8' r='2.5' stroke='currentColor' strokeWidth='1.5' />
        <path d='M21 19c0-2.5-1.8-4-4-4' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
      </svg>
    )
  }

  // about
  return (
    <svg className={combined} viewBox='0 0 24 24' fill='none' aria-hidden>
      <circle cx='12' cy='8' r='3.5' stroke='currentColor' strokeWidth='1.5' />
      <path
        d='M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
      />
    </svg>
  )
}
