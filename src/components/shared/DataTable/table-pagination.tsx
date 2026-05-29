'use client'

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
        <span className='px-2 text-xs tabular-nums text-muted-foreground'>
          {page} / {totalPages || 1}
        </span>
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
