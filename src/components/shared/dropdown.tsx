'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { List, ListItem } from '@/components/ui/list'

export interface DropdownOption {
  value: string | number
  label: string
  disabled?: boolean
}

interface DropdownProps {
  options: DropdownOption[]
  value?: string | number
  onChange: (value: string | number) => void
  placeholder?: string
  label?: string
  className?: string
  disabled?: boolean
}

export function Dropdown({
  options,
  value,
  onChange,
  placeholder = 'Select option',
  label,
  className,
  disabled
}: DropdownProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (option: DropdownOption) => {
    if (option.disabled) return
    onChange(option.value)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      {label && (
        <label className='mb-1.5 block text-sm font-medium text-foreground'>
          {label}
        </label>
      )}
      <button
        type='button'
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex h-10 w-full items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm transition-all',
          'hover:bg-muted/50 focus:outline-none focus:ring-2 focus:ring-max-teal disabled:cursor-not-allowed disabled:opacity-50',
          open && 'ring-2 ring-max-teal'
        )}
      >
        <span className={cn('truncate', !selectedOption && 'text-muted-foreground')}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          className={cn(
            'h-4 w-4 text-muted-foreground transition-transform duration-200',
            open && 'rotate-180'
          )}
          fill='none'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M19 9l-7 7-7-7'
          />
        </svg>
      </button>

      {open && (
        <div className='absolute z-50 mt-1 w-full overflow-hidden rounded-md border border-border bg-card shadow-lg animate-in fade-in zoom-in-95 duration-100'>
          <List className='max-h-60'>
            {options.length === 0 ? (
              <ListItem className='cursor-default text-xs text-muted-foreground hover:bg-transparent'>
                No options available
              </ListItem>
            ) : (
              options.map((option) => (
                <ListItem
                  key={option.value}
                  active={option.value === value}
                  onClick={() => handleSelect(option)}
                  className={cn(option.disabled && 'cursor-not-allowed opacity-50 hover:bg-transparent')}
                >
                  {option.label}
                </ListItem>
              ))
            )}
          </List>
        </div>
      )}
    </div>
  )
}
