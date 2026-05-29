'use client'

import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/hooks/use-sidebar'

export function NavHeader() {
  const { collapsed } = useSidebar()

  return (
    <div
      className={cn(
        'flex h-14 shrink-0 items-center border-b border-white/15 px-3',
        collapsed ? 'justify-center' : 'gap-2'
      )}
    >
      <Link
        href='/dashboard'
        className={cn(
          'flex items-center gap-2 font-bold tracking-tight text-white',
          collapsed && 'justify-center'
        )}
      >
        <span className='flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-sm font-bold text-white'>
          M
        </span>
        {!collapsed && (
          <span className='truncate text-sm'>{siteConfig.name}</span>
        )}
      </Link>
    </div>
  )
}
