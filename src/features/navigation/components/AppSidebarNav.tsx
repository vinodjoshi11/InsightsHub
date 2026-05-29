'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useSidebar } from '@/hooks/use-sidebar'
import { NAV_ITEMS } from '@/constants/app-constants'
import { NavIcon } from './nav-icons'

export function AppSidebarNav() {
  const pathname = usePathname()
  const { collapsed } = useSidebar()

  return (
    <nav className='flex-1 space-y-1 overflow-y-auto p-2' aria-label='Main'>
      {NAV_ITEMS.map((item) => {
        const active =
          pathname === item.path || pathname.startsWith(`${item.path}/`)

        return (
          <Link
            key={item.id}
            href={item.path}
            title={collapsed ? item.label : undefined}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
              active
                ? 'bg-white/20 text-white'
                : 'text-white/80 hover:bg-white/10 hover:text-white',
              collapsed && 'justify-center px-2'
            )}
          >
            <NavIcon name={item.icon} />
            {!collapsed && <span>{item.label}</span>}
          </Link>
        )
      })}
    </nav>
  )
}
