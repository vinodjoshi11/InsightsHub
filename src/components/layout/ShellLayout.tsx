'use client'

import { usePathname } from 'next/navigation'
import { AppLayout } from '@/components/layout/AppLayout'

// Routes that render without the app shell (sidebar + header)
const PUBLIC_PATHS = new Set(['/login'])

export function ShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  if (PUBLIC_PATHS.has(pathname)) {
    return <>{children}</>
  }

  return <AppLayout>{children}</AppLayout>
}
