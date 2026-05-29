'use client'

import { defaultAuthCredentials } from '@/config/auth'
import { useAuth } from '@/context/auth/auth-context'
import { useSidebar } from '@/hooks/use-sidebar'
import { Button } from '@/components/ui/button'

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')
    .slice(0, 2)
}

function LogoutIcon() {
  return (
    <svg
      className='h-5 w-5 shrink-0 text-white/70'
      viewBox='0 0 24 24'
      fill='none'
      aria-hidden
    >
      <path
        d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'
        stroke='currentColor'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export function NavProfile() {
  const { collapsed } = useSidebar()
  const { authLoginId, logout } = useAuth()

  const displayName = defaultAuthCredentials.authDisplayName
  const email = authLoginId || defaultAuthCredentials.authLoginId
  const initials = getInitials(displayName)

  const handleLogout = () => {
    logout() // clears cookie + sessionStorage, then navigates to /login
  }

  if (collapsed) {
    return (
      <div className='space-y-2 border-t border-white/15 p-2'>
        <div
          className='mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#d4e000] text-xs font-bold text-[#13352c]'
          title={displayName}
        >
          {initials}
        </div>
        <Button
          variant='ghost'
          size='icon'
          onClick={handleLogout}
          aria-label='Log out'
          className='mx-auto block h-9 w-9 text-white/80 hover:bg-white/10'
        >
          <LogoutIcon />
        </Button>
      </div>
    )
  }

  return (
    <div className='border-t border-white/15 p-3'>
      <div className='flex items-center gap-3 rounded-xl bg-white/10 p-3'>
        <div
          className='flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d4e000] text-sm font-bold text-[#13352c]'
          aria-hidden
        >
          {initials}
        </div>
        <div className='min-w-0 flex-1'>
          <p className='truncate text-sm font-semibold text-white'>
            {displayName}
          </p>
          <p className='truncate text-xs text-white/60' title={email}>
            {email}
          </p>
        </div>
        <Button
          variant='ghost'
          size='icon'
          onClick={handleLogout}
          aria-label='Log out'
          className='h-8 w-8 shrink-0 p-1 text-white/60 hover:bg-white/10'
        >
          <LogoutIcon />
        </Button>
      </div>
    </div>
  )
}
