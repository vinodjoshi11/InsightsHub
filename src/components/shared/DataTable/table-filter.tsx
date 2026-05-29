'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { Input } from '@/components/ui/input'
import { List, ListItem } from '@/components/ui/list'

export interface FilterOption {
  value: string
  label: string
}

interface TableFilterProps {
  label: string
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
  searchable?: boolean
  className?: string
}

export function TableFilter({
  label,
  options,
  value,
  onChange,
  searchable = true,
  className
}: TableFilterProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  const selected = options.find((o) => o.value === value)
  const filtered =
    searchable && search
      ? options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()))
      : options

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
        setSearch('')
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  function select(val: string) {
    onChange(val)
    setOpen(false)
    setSearch('')
  }

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type='button'
        onClick={() => setOpen((o) => !o)}
        className='flex min-w-36 items-center justify-between gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground transition-colors hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring'
        aria-haspopup='listbox'
        aria-expanded={open}
      >
        <span className='truncate'>
          <span className='text-muted-foreground'>{label}: </span>
          {selected?.label ?? 'All'}
        </span>
        <svg
          className={cn(
            'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
            open && 'rotate-180'
          )}
          viewBox='0 0 24 24'
          fill='none'
          aria-hidden
        >
          <path
            d='M6 9l6 6 6-6'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>
      </button>

      {open && (
        <div className='absolute left-0 top-full z-50 mt-1 min-w-full overflow-hidden rounded-lg border border-border bg-card shadow-lg'>
          {searchable && (
            <div className='border-b border-border p-2'>
              <Input
                autoFocus
                type='text'
                placeholder='Search…'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className='h-8 text-xs'
              />
            </div>
          )}
          <List>
            {filtered.length === 0 ? (
              <ListItem className='cursor-default text-xs text-muted-foreground hover:bg-transparent'>
                No options
              </ListItem>
            ) : (
              filtered.map((opt) => (
                <ListItem
                  key={opt.value}
                  active={opt.value === value}
                  onClick={() => select(opt.value)}
                >
                  {opt.label}
                </ListItem>
              ))
            )}
          </List>
        </div>
      )}
    </div>
  )
}
