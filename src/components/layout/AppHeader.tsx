'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Fragment, useMemo } from 'react'
import { ThemeToggle } from '@/components/shared/theme-toggle'
import { ROUTE_LABELS } from '@/constants/app-constants'
import { useSidebar } from '@/hooks/use-sidebar'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export function AppHeader() {
  const pathname = usePathname()
  const { toggle, collapsed } = useSidebar()

  const breadcrumbs = useMemo(() => {
    const segments = pathname.split('/').filter(Boolean)

    const formatLabel = (segment: string) =>
      ROUTE_LABELS[segment] ??
      segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

    if (segments.length === 0) {
      return [{ id: 'home', href: '/dashboard', label: 'Home', isCurrent: true }]
    }

    const trail = segments.map((segment, index) => ({
      id: segments.slice(0, index + 1).join('/'),
      href: `/${segments.slice(0, index + 1).join('/')}`,
      label: formatLabel(segment),
      isCurrent: index === segments.length - 1
    }))

    // On /dashboard only, show a single crumb — avoid duplicate /dashboard keys
    if (segments.length === 1 && segments[0] === 'dashboard') {
      return trail
    }

    return [
      { id: 'home', href: '/dashboard', label: 'Home', isCurrent: false },
      ...trail
    ]
  }, [pathname])

  return (
    <header
      className={cn(
        'sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border',
        'bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80'
      )}
    >
      <Button
        variant='outline'
        size='icon'
        onClick={toggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className='h-9 w-9 text-muted-foreground'
      >
        <svg className='h-5 w-5' viewBox='0 0 24 24' fill='none' aria-hidden>
          <path
            d='M4 7h16M4 12h16M4 17h10'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
          />
        </svg>
      </Button>

      <nav aria-label='Breadcrumb' className='min-w-0 flex-1'>
        <ol className='flex flex-wrap items-center gap-1 text-sm text-muted-foreground'>
          {breadcrumbs.map((item, index) => (
            <Fragment key={item.id}>
              {index > 0 && <span className='px-1 text-border'>/</span>}
              <li>
                {item.isCurrent ? (
                  <span className='font-medium text-foreground'>{item.label}</span>
                ) : (
                  <Link
                    href={item.href}
                    className='hover:text-foreground'
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            </Fragment>
          ))}
        </ol>
      </nav>

      <ThemeToggle />
    </header>
  )
}
