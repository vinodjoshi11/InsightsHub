'use client'

import { AppHeader } from '@/components/layout/AppHeader'
import { AppSidebar } from '@/features/navigation/components/AppSidebar'
import { SidebarProvider } from '@/hooks/use-sidebar'

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className='flex min-h-screen'>
        <AppSidebar />
        <div className='flex min-w-0 flex-1 flex-col'>
          <AppHeader />
          <div className='flex-1 p-4 sm:p-6 lg:p-8'>{children}</div>
        </div>
      </div>
    </SidebarProvider>
  )
}
