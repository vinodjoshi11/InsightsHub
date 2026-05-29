'use client'

interface TableToolbarProps {
  children: React.ReactNode
}

export function TableToolbar({ children }: TableToolbarProps) {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      {children}
    </div>
  )
}
