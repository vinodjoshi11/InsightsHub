'use client'

import { AuthProvider } from '@/context/auth/auth-context'
import { ThemeProvider } from './theme-provider'

import { Toaster } from 'sonner'

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>{children}</AuthProvider>
      <Toaster position='top-center' richColors />
    </ThemeProvider>
  )
}
