'use client'

import { cn } from '@/lib/utils'
import { useSidebar } from '@/hooks/use-sidebar'
import { AppSidebarNav } from './AppSidebarNav'
import { NavHeader } from './NavHeader'
import { NavProfile } from './NavProfile'

export function AppSidebar() {
  const { collapsed } = useSidebar()

  return (
    <aside
      className={cn(
        'sticky top-0 flex h-screen shrink-0 flex-col border-r border-max-teal bg-[#005151] text-white transition-[width] duration-200',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <NavHeader />
      <AppSidebarNav />
      <NavProfile />
    </aside>
  )
}
