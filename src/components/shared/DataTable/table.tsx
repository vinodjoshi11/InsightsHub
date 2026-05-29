'use client'

import {
  Table,
  TableBody,
  TableCell,
  TableEmpty,
  TableHead,
  TableHeaderCell,
  TableRow
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

export interface TableColumn<T> {
  key: string
  header: string
  className?: string
  sortable?: boolean
  render: (row: T) => React.ReactNode
}

interface DataTableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  emptyMessage?: string
  className?: string
  sortField?: string
  sortDirection?: 'asc' | 'desc'
  onSort?: (field: string) => void
}

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyMessage,
  className,
  sortField,
  sortDirection,
  onSort
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return <TableEmpty message={emptyMessage} />
  }

  return (
    <Table className={cn(className)}>
      <TableHead>
        <TableRow className='hover:bg-transparent'>
          {columns.map((col) => (
            <TableHeaderCell 
              key={col.key} 
              className={cn(col.className, col.sortable && 'cursor-pointer select-none hover:text-foreground')}
              onClick={() => col.sortable && onSort?.(col.key)}
            >
              <div className="flex items-center gap-1">
                {col.header}
                {col.sortable && sortField === col.key && (
                  <span className="text-max-teal ml-1">
                    {sortDirection === 'asc' ? '↑' : '↓'}
                  </span>
                )}
                {col.sortable && sortField !== col.key && (
                  <span className="text-muted-foreground/30 ml-1 opacity-0 group-hover:opacity-100">
                    ↕
                  </span>
                )}
              </div>
            </TableHeaderCell>
          ))}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={rowKey(row)}>
            {columns.map((col) => (
              <TableCell key={col.key} className={col.className}>
                {col.render(row)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
