'use client'

interface TableSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export function TableSearch({
  value,
  onChange,
  placeholder = 'Search…',
  className
}: TableSearchProps) {
  return (
    <div className={`relative w-20 flex-1 ${className ?? ''}`}>
      <svg
        className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground'
        viewBox='0 0 24 24'
        fill='none'
        aria-hidden
      >
        <circle cx='11' cy='11' r='7' stroke='currentColor' strokeWidth='1.5' />
        <path d='M16.5 16.5L21 21' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' />
      </svg>
      <input
        type='search'
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring'
      />
    </div>
  )
}
