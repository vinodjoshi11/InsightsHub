'use client'

import React from 'react'
import { Button } from '@/components/ui/button'

interface TablePaginationProps {
  page: number
  totalPages: number
  total: number
  pageSize: number
  onPageChange: (page: number) => void
}

export function TablePagination({
  page,
  totalPages,
  total,
  pageSize,
  onPageChange
}: TablePaginationProps) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, total)

  return (
    <div className='flex items-center justify-between gap-4 text-sm text-muted-foreground'>
      <span className='text-xs'>
        {total === 0 ? '0 results' : `${from}–${to} of ${total}`}
      </span>
      <div className='flex items-center gap-1'>
        <Button
          variant='outline'
          size='sm'
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className='h-8'
        >
          Previous
        </Button>
        {/* Page Numbers */}
        <div className="flex px-2 space-x-1">
          {Array.from({ length: totalPages || 1 }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || (p >= page - 1 && p <= page + 1))
            .map((p, idx, arr) => (
              <React.Fragment key={p}>
                {idx > 0 && arr[idx - 1] !== p - 1 && <span className="px-1 py-1">...</span>}
                <Button
                  variant={p === page ? undefined : 'ghost'}
                  size="sm"
                  onClick={() => onPageChange(p)}
                  className={`h-8 w-8 p-0 ${p === page ? 'bg-max-teal hover:bg-max-teal-light' : ''}`}
                >
                  {p}
                </Button>
              </React.Fragment>
            ))}
        </div>
        <Button
          variant='outline'
          size='sm'
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className='h-8'
        >
          Next
        </Button>
      </div>
    </div>
  )
}
